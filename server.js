import { DatabaseSync } from "node:sqlite";
import { randomBytes, randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
const day = (t) => new Date(t + 32400000).toISOString().slice(0, 10);
const check = (ok, status = 400) => {
  if (!ok) throw Object.assign(new Error("invalid request"), { status });
};
const label = (s, max = 100) => {
  check(typeof s === "string" && s.trim() && s.length <= max);
  return s.trim();
};
const number = (n, min = 0) => {
  check(Number.isFinite(n) && n >= min && n <= 1e8);
  return n;
};
export function service(file, clock = Date.now) {
  const db = new DatabaseSync(file);
  db.exec(
    "PRAGMA busy_timeout=4000; CREATE TABLE IF NOT EXISTS rooms(code TEXT PRIMARY KEY,data TEXT NOT NULL); CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,code TEXT,slot INTEGER);",
  );
  function apply(sid, p) {
    const now = clock(),
      today = day(now),
      act = p.act;
    let me = db.prepare("SELECT * FROM sessions WHERE id=?").get(sid);
    if (!me && act === "get") return null;
    let code = me?.code,
      slot = me?.slot;
    if (act === "join") {
      check(!me, 409);
      code = p.code
        ? label(p.code, 16).toLowerCase()
        : randomBytes(8).toString("hex");
      if (!p.code)
        db.prepare("INSERT INTO rooms VALUES(?,?)").run(
          code,
          JSON.stringify({
            people: [],
            items: [],
            layout: [],
            placedAt: [],
            acquiredAt: [],
            awards: [],
            next: 0,
          }),
        );
    }
    check(code, 401);
    const row = db.prepare("SELECT data FROM rooms WHERE code=?").get(code);
    check(row, 404);
    const room = JSON.parse(row.data);
    if (act === "join") {
      slot = room.next++;
      room.people.push({ slot, name: label(p.name, 24), island: randomUUID() });
      db.prepare("INSERT INTO sessions VALUES(?,?,?)").run(sid, code, slot);
    }
    const user = room.people.find((x) => x.slot === slot);
    check(user, 403);
    const item = room.items.find((x) => x.id === p.id);
    const mine = () => check(item && item.owner === slot, 403);
    const habit = () => {
      mine();
      check(item.habit && !item.habit.retired);
      return item.habit;
    };
    const goal = (h, date) =>
      h.goals[
        Object.keys(h.goals)
          .sort()
          .reverse()
          .find((d) => d <= date)
      ] ?? h.goal;
    const score = (entries = room.items) =>
      entries.reduce(
        (sum, i) =>
          sum +
          (i.habit
            ? Object.entries(i.habit.logs).filter(
                ([d, v]) => v >= goal(i.habit, d),
              ).length
            : +!!i.done),
        0,
      );
    function schedule() {
      const pace = p.pace ?? "daily";
      check(["daily", "week", "month", "free"].includes(pace));
      const quota = p.quota;
      if (quota !== undefined) {
        check(["week","month"].includes(pace) && Number.isInteger(quota) && quota > 0 && quota <= 99999 && p.goal === 1);
        return {pace, days:1, quota};
      }
      const days = ["week","month"].includes(pace) ? p.days : 1;
      check(Number.isInteger(days) && days >= 1 && days <= (pace === "week" ? 7 : 28));
      return {pace, days, quota};
    }
    function award(date) {
      if (!room.awards.some((a) => a.slot === slot && a.date === date))
        room.awards.push({
          slot,
          date,
          at: now,
          title: item.title,
          name: user.name,
          id: item.id,
        });
    }
    switch (act) {
      case "join":
      case "get":
      case "visit":
      case "hello":
        break;
      case "travel": {
        check(p.origin === user.island && room.people.some(x => x.slot !== slot && x.island === p.destination),409);
        check(room.awards.some(a => a.slot === slot),409);
        const spent = user.spent ?? 0;
        check(p.spent === spent && spent < 1 + score(room.items.filter(i => i.owner === slot)),409);
        user.spent = spent + 1;
        break;
      }
      case "rename":
        user.name = label(p.name, 24);
        break;
      case "leave":
      case "reset":
        room.people = room.people.filter((x) => x.slot !== slot);
        room.items = room.items.filter((x) => x.owner !== slot);
        room.awards = room.awards.filter((x) => x.slot !== slot);
        db.prepare("DELETE FROM sessions WHERE id=?").run(sid);
        if (!room.people.length) {
          db.prepare("DELETE FROM rooms WHERE code=?").run(code);
          return null;
        }
        break;
      case "add":
      case "habit": {
        const i = {
          id: randomUUID(),
          owner: slot,
          title: label(p.title),
          ping: 0,
          done: 0,
        };
        if (act === "add") {
          check(Number.isSafeInteger(p.due) && p.due > 0 && p.due < 1e14);
          i.due = p.due;
        } else
          i.habit = {
            ...schedule(),
            unit: label(p.unit, 20),
            goal: number(p.goal, 0.001),
            since: today,
            logs: {},
            goals: {},
          };
        room.items.push(i);
        break;
      }
      case "ping":
        check(item && item.owner !== slot, 403);
        item.ping = now;
        item.from = slot;
        break;
      case "check":
        mine();
        check(!item.habit);
        if (p.previous !== undefined) check(p.previous === item.done, 409);
        item.done = item.done ? 0 : now;
        if (item.done) award(today);
        break;
      case "editHabit": {
        const h = habit();
        item.title = label(p.title);
        if (p.pace !== undefined) Object.assign(h,schedule());
        h.goals[today] = number(p.goal, 0.001);
        if (h.logs[today] >= goal(h, today)) award(today);
        break;
      }
      case "retire":
        habit().retired = true;
        break;
      case "log": {
        const h = habit(),
          d = p.date;
        check(
          typeof d === "string" &&
            /^\d{4}-\d\d-\d\d$/.test(d) &&
            Number.isFinite(Date.parse(d)) &&
            day(Date.parse(d)) === d &&
            d >= h.since &&
            d <= today,
        );
        h.logs[d] = number(p.value);
        if (p.value >= goal(h, d)) award(d);
        break;
      }
      case "place": {
        const { index: i, pos } = p,
          n = room.layout.length;
        check(
          Number.isInteger(i) &&
            i >= 0 &&
            i <= n &&
            Number.isInteger(pos) &&
            pos >= 0 &&
            pos < 3 * (Math.floor(n / 3) + 1),
        );
        if (i === n) {
          check(
            score() >= 3 * (n + 1) + 2 * Math.floor(n / 3) &&
              !room.layout.includes(pos),
            409,
          );
          room.placedAt.push(now);
        }
        const other = room.layout.indexOf(pos);
        if (other >= 0) room.layout[other] = room.layout[i];
        room.layout[i] = pos;
        break;
      }
      default:
        check(false);
    }
    if (["check", "log", "editHabit"].includes(act)) {
      const points = score();
      for (
        let n = room.acquiredAt.length;
        points >= 3 * (n + 1) + 2 * Math.floor(n / 3);
        n++
      )
        room.acquiredAt.push(now);
    }
    if (act !== "get")
      db.prepare("UPDATE rooms SET data=? WHERE code=?").run(
        JSON.stringify(room),
        code,
      );
    return ["leave", "reset"].includes(act)
      ? null
      : { ...room, code, side: slot, today };
  }
  const server = createServer(async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      const path = new URL(req.url, "http://local").pathname;
      if (path === "/api/health") {
        check(req.method === "GET" || req.method === "HEAD", 405);
        res.setHeader("Content-Type", "application/json");
        return res.end(JSON.stringify({ ok: true, service: "panopark" }));
      }
      if (path !== "/api") {
        check(req.method === "GET" || req.method === "HEAD", 405);
        const name = path === "/" ? "/index.html" : path;
        check(
          /^\/[\w./-]+\.(js|html|svg|css)$/.test(name) && !name.includes(".."),
          404,
        );
        const data = await readFile(
          new URL("./public" + name, import.meta.url),
        );
        res.setHeader(
          "Content-Type",
          {
            html: "text/html",
            js: "text/javascript",
            svg: "image/svg+xml",
            css: "text/css",
          }[name.split(".").pop()] + "; charset=utf-8",
        );
        return res.end(data);
      }
      check(
        req.method === "POST" &&
          req.headers["content-type"]?.split(";")[0] === "application/json",
        415,
      );
      const origin = req.headers.origin;
      if (origin)
        check(
          origin ===
            (process.env.PUBLIC_ORIGIN ||
              (origin.startsWith("https:") ? "https://" : "http://") +
                req.headers.host),
          403,
        );
      let bytes = 0,
        b = [];
      for await (const chunk of req) {
        bytes += chunk.length;
        check(bytes <= 16384, 413);
        b.push(chunk);
      }
      const p = JSON.parse(Buffer.concat(b));
      check(p && typeof p.act === "string");
      let sid =
        req.headers.cookie?.match(
          /(?:^|; *)panopark=([0-9a-f]{64})(?:;|$)/,
        )?.[1] || "";
      if (
        p.act === "join" &&
        !db.prepare("SELECT 1 FROM sessions WHERE id=?").get(sid)
      ) {
        sid = randomBytes(32).toString("hex");
        res.setHeader(
          "Set-Cookie",
          "panopark=" +
            sid +
            "; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000" +
            ((process.env.PUBLIC_ORIGIN || origin)?.startsWith("https:")
              ? "; Secure"
              : ""),
        );
      }
      db.exec("BEGIN IMMEDIATE");
      let result;
      try {
        result = apply(sid, p);
        db.exec("COMMIT");
      } catch (err) {
        db.exec("ROLLBACK");
        throw err;
      }
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(result));
    } catch (err) {
      res.statusCode =
        err.status ||
        (err.code === "ENOENT" ? 404 : err instanceof SyntaxError ? 400 : 500);
      res.end("null");
    }
  });
  server.on("close", () => db.close());
  return server;
}
if (import.meta.url === pathToFileURL(process.argv[1]).href)
  service(process.env.DB_PATH || "park.sqlite").listen(
    Number(process.env.PORT || 8080),
    process.env.HOST || "127.0.0.1",
  );
