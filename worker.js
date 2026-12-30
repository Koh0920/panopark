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
const hex = (bytes) =>
  [...crypto.getRandomValues(new Uint8Array(bytes))]
    .map((value) => value.toString(16).padStart(2, "0"))
    .join("");

export class PanoparkRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.sql = ctx.storage.sql;
    this.sql.exec(
      "CREATE TABLE IF NOT EXISTS rooms (code TEXT PRIMARY KEY, data TEXT NOT NULL)",
    );
    this.sql.exec(
      "CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, code TEXT, slot INTEGER)",
    );
  }

  get(query, args = []) {
    return this.sql.exec(query, ...args).toArray()[0];
  }

  run(query, args = []) {
    return this.sql.exec(query, ...args);
  }

  apply(sid, p) {
    const now = Date.now();
    const today = day(now);
    const act = p.act;
    let me = this.get("SELECT * FROM sessions WHERE id=?", [sid]);
    if (!me && act === "get") return null;
    let code = me?.code;
    let slot = me?.slot;
    if (act === "join") {
      check(!me, 409);
      code = p.code ? label(p.code, 16).toLowerCase() : hex(8);
      if (!p.code)
        this.run("INSERT INTO rooms VALUES(?,?)", [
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
        ]);
    }
    check(code, 401);
    const row = this.get("SELECT data FROM rooms WHERE code=?", [code]);
    check(row, 404);
    const room = JSON.parse(row.data);
    if (act === "join") {
      slot = room.next++;
      room.people.push({ slot, name: label(p.name, 24), island: crypto.randomUUID() });
      this.run("INSERT INTO sessions VALUES(?,?,?)", [sid, code, slot]);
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
        this.run("DELETE FROM sessions WHERE id=?", [sid]);
        if (!room.people.length) {
          this.run("DELETE FROM rooms WHERE code=?", [code]);
          return null;
        }
        break;
      case "add":
      case "habit": {
        const i = {
          id: crypto.randomUUID(),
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
      this.run("UPDATE rooms SET data=? WHERE code=?", [
        JSON.stringify(room),
        code,
      ]);
    return ["leave", "reset"].includes(act)
      ? null
      : { ...room, code, side: slot, today };
  }

  async fetch(request) {
    try {
      const path = new URL(request.url).pathname;
      if (path === "/api/health") {
        if (request.method !== "GET" && request.method !== "HEAD")
          return new Response("null", { status: 405 });
        return Response.json({ ok: true, service: "panopark" });
      }
      if (path !== "/api") return new Response("Not Found", { status: 404 });
      if (
        request.method !== "POST" ||
        request.headers.get("content-type")?.split(";")[0] !==
          "application/json"
      )
        return new Response("null", { status: 415 });
      const text = await request.text();
      if (new TextEncoder().encode(text).byteLength > 16384)
        return new Response("null", { status: 413 });
      let p;
      try {
        p = JSON.parse(text);
      } catch {
        return new Response("null", { status: 400 });
      }
      check(p && typeof p.act === "string");
      const cookie = request.headers.get("cookie") || "";
      let sid = cookie.match(/(?:^|; *)panopark=([0-9a-f]{64})(?:;|$)/)?.[1] || "";
      let newCookie = null;
      if (
        p.act === "join" &&
        !this.get("SELECT 1 AS ok FROM sessions WHERE id=?", [sid])
      ) {
        sid = hex(32);
        newCookie = `panopark=${sid}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000; Secure`;
      }
      let result;
      try {
        result = this.ctx.storage.transactionSync(() => this.apply(sid, p));
      } catch (error) {
        return new Response("null", {
          status: error.status || 400,
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
        });
      }
      const headers = {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      };
      if (newCookie) headers["Set-Cookie"] = newCookie;
      return new Response(JSON.stringify(result), { status: 200, headers });
    } catch {
      return new Response("null", {
        status: 400,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      });
    }
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api" || url.pathname === "/api/health") {
      const origin = request.headers.get("origin");
      if (origin && origin !== env.PUBLIC_ORIGIN)
        return new Response("null", { status: 403 });
      return env.PANOPARK.getByName("shared").fetch(request);
    }
    if (url.pathname.startsWith("/api/")) return new Response("Not Found", { status: 404 });
    return env.ASSETS.fetch(request);
  },
};
