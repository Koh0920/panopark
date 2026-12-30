import { JSDOM } from "jsdom";
import { service } from "./server.js";
import { setTimeout as wait } from "node:timers/promises";
const s = service(":memory:");
await new Promise((r) => s.listen(0, "127.0.0.1", r));
const url = "http://127.0.0.1:" + s.address().port;
const { window } = new JSDOM('<div id="root"></div>', { url });
for (const key of [
  "window",
  "document",
  "FormData",
  "history",
  "location",
  "sessionStorage",
  "HTMLElement",
  "Node",
])
  globalThis[key] = window[key];
window.scrollTo = () => {};
window.HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
window.HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new window.Event("close"));
};
let cookie = "";
const raw = fetch;
globalThis.fetch = async (path, opt) => {
  const r = await raw(url + path, {
    ...opt,
    headers: { ...opt.headers, cookie },
  });
  cookie = r.headers.get("set-cookie")?.split(";")[0] || cookie;
  return r;
};
const { t, i } =
  await import("./public/_next/static/chunks/framework-D_rUT4EX.js");
const { default: Board } =
  await import("./public/board.js");
const root = t().createRoot(document.querySelector("#root"));
root.render(i().createElement(Board, {}));
const click = async (name) => {
  const el = [...document.querySelectorAll("button")].find(
    (b) => b.textContent.trim() === name,
  );
  if (!el) throw Error(name + document.body.textContent);
  el.click();
  await wait(120);
};
await wait(250);
await click("公園をつくる");
document.querySelector("[name=name]").value = "A";
document.querySelector("form").requestSubmit();
await wait(180);
await click("追加");
document.querySelector("form").requestSubmit();
await wait(160);
import assert from "node:assert/strict";
const tap = async label => {
  document.querySelector('[aria-label="'+label+'"]').click();
  await wait(120);
};
await tap("深呼吸を1回するを完了にする");
assert(document.querySelector("dialog").textContent.includes("獲得"));
await click("閉じる");
await tap("右へ移動");
assert(document.querySelector(".way.exit"));
await tap("右へ移動");
assert(document.querySelector(".cross"));
await wait(1600);
assert(document.querySelector(".shelf"));
await click("島の地図");
assert(document.querySelector(".islands"));
await click("習慣の記録");
assert(document.querySelector(".dashboard"));
await click("習慣を追加");
assert(!document.querySelector('[name=days]'));
assert(!document.body.textContent.includes("1日分の目標"));
const form=document.querySelector('form');
form.elements.title.value="読書";
form.elements.unit.value="冊";
form.elements.quantity.value="3";
form.requestSubmit();
await wait(180);
assert(document.querySelector(".habitScore").textContent.includes("今週 0/3冊"));
await tap("読書の数量を記録");
document.querySelector('[name=value]').value="3";
document.querySelector('form').requestSubmit();
await wait(180);
assert(document.querySelector(".habitScore").textContent.includes("今週 3/3冊"));
assert(document.querySelector(".habitScore").textContent.includes("目標達成"));
root.unmount();
s.close();
