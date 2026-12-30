import { test } from "node:test";
import assert from "node:assert/strict";
import { service } from "./server.js";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
const dir = mkdtempSync(tmpdir() + "/park-");
let server,
  now = Date.parse("2028-02-28T14:59:00Z");
async function start() {
  server = service(dir + "/test.sqlite", () => now);
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
}
function client() {
  let cookie = "";
  return async (act, data = {}, status = 200) => {
    const response = await fetch(
      "http://127.0.0.1:" + server.address().port + "/api",
      {
        method: "POST",
        headers: { cookie, "content-type": "application/json" },
        body: JSON.stringify({ act, ...data }),
      },
    );
    cookie = response.headers.get("set-cookie")?.split(";")[0] || cookie;
    assert.equal(response.status, status, act);
    return response.json();
  };
}
test("two islands, permissions, shared park, persistence, leap day and personal reset", async (t) => {
  await start();
  t.after(() => {
    server.close();
    rmSync(dir, { recursive: true });
  });
  const a = client(),
    b = client(),
    c = client();
  const { code } = await a("join", { name: "A" });
  const room = await b("join", { code, name: "B" });
  assert.notEqual(room.people[0].island, room.people[1].island);
  const {
    items: [{ id }],
  } = await a("add", { title: "休む", due: now });
  await b("check", { id }, 403);
  await b("ping", { id });
  await c("join", { name: "C" });
  await c("ping", { id }, 403);
  const trip = {origin:room.people[0].island,destination:room.people[1].island,spent:0};
  await a("travel",trip,409);
  await a("check", { id, previous: 0 });
  assert.equal((await a("travel",trip)).people[0].spent,1);
  await a("travel",trip,409);
  await a("travel",{...trip,spent:1});
  await a("travel",{...trip,spent:2},409);
  await a("check", { id, previous: 0 }, 409);
  await a("check", { id });
  await a("check", { id });
  assert.equal((await b("get")).awards.length, 1);
  const hid = (await b("habit", { title: "歩く", goal: 3, unit: "歩" }))
    .items[1].id;
  await b("log", { id: hid, date: "2028-02-28", value: 3 });
  now += 120000;
  const state = await b("log", { id: hid, date: "2028-02-29", value: 4 });
  assert.equal(state.awards.length, 3);
  assert.equal(state.today, "2028-02-29");
  await b("log", { id: hid, date: "2028-02-30", value: 1 }, 400);
  assert.equal(state.acquiredAt[0], now);
  now += 60000;
  await a("place", { index: 0, pos: 0 });
  await new Promise((r) => server.close(r));
  await start();
  assert.equal((await b("get")).acquiredAt[0], now - 60000);
  assert.equal((await b("get")).placedAt[0], now);
  await a("reset");
  assert.equal(await a("get"), null);
  assert.equal((await b("get")).awards.length, 2);
  await b("leave");
  await a("join", { name: "A", code }, 404);
});
