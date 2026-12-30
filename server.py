"""Panopark's single-origin HTTP API for the OpenExplore managed process runtime.

The browser code and its POST /api contract are unchanged. This is the same
state machine as server.js, backed by Python's stdlib sqlite3 and mounted at
/data by the Ckd authored route.
"""

import json
import math
import os
import re
import secrets
import sqlite3
import sys
import time
import uuid
from datetime import date, datetime, timezone
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import urlsplit


def day(timestamp_ms):
    return datetime.fromtimestamp((timestamp_ms + 32400000) / 1000, timezone.utc).date().isoformat()


class ApiError(Exception):
    def __init__(self, status):
        super().__init__("invalid request")
        self.status = status


def check(ok, status=400):
    if not ok:
        raise ApiError(status)


def label(value, max_length=100):
    check(isinstance(value, str) and value.strip() and len(value) <= max_length)
    return value.strip()


def number(value, minimum=0):
    check(
        isinstance(value, (int, float))
        and not isinstance(value, bool)
        and math.isfinite(value)
        and value >= minimum
        and value <= 1e8
    )
    return value


class Application:
    def __init__(self, path, clock=None):
        self.clock = clock or (lambda: int(time.time() * 1000))
        self.db = sqlite3.connect(path, isolation_level=None)
        self.db.row_factory = sqlite3.Row
        self.db.executescript(
            "PRAGMA busy_timeout=4000;"
            "CREATE TABLE IF NOT EXISTS rooms(code TEXT PRIMARY KEY,data TEXT NOT NULL);"
            "CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,code TEXT,slot INTEGER);"
        )

    def query(self, sql, args=()):
        return self.db.execute(sql, args).fetchone()

    def run(self, sql, args=()):
        self.db.execute(sql, args)

    def apply(self, sid, p):
        now = self.clock()
        today = day(now)
        act = p.get("act")
        me = self.query("SELECT * FROM sessions WHERE id=?", (sid,))
        if me is None and act == "get":
            return None
        code = me["code"] if me else None
        slot = me["slot"] if me else None

        if act == "join":
            check(me is None, 409)
            code = label(p.get("code"), 16).lower() if p.get("code") else secrets.token_hex(8)
            if not p.get("code"):
                self.run(
                    "INSERT INTO rooms VALUES(?,?)",
                    (
                        code,
                        json.dumps(
                            {
                                "people": [],
                                "items": [],
                                "layout": [],
                                "placedAt": [],
                                "acquiredAt": [],
                                "awards": [],
                                "next": 0,
                            },
                            separators=(",", ":"),
                        ),
                    ),
                )
        check(bool(code), 401)
        row = self.query("SELECT data FROM rooms WHERE code=?", (code,))
        check(row is not None, 404)
        room = json.loads(row["data"])

        if act == "join":
            slot = room["next"]
            room["next"] += 1
            room["people"].append(
                {"slot": slot, "name": label(p.get("name"), 24), "island": str(uuid.uuid4())}
            )
            self.run("INSERT INTO sessions VALUES(?,?,?)", (sid, code, slot))

        user = next((person for person in room["people"] if person["slot"] == slot), None)
        check(user is not None, 403)
        item = next((entry for entry in room["items"] if entry.get("id") == p.get("id")), None)

        def mine():
            check(item is not None and item.get("owner") == slot, 403)

        def habit():
            mine()
            check(bool(item.get("habit")) and not item["habit"].get("retired"))
            return item["habit"]

        def goal(h, on_date):
            newer = [d for d in h["goals"] if d <= on_date]
            return h["goals"][max(newer)] if newer else h["goal"]

        def score(owner=None):
            total = 0
            for entry in room["items"]:
                if owner is not None and entry["owner"] != owner:
                    continue
                if entry.get("habit"):
                    total += sum(
                        1
                        for on_date, value in entry["habit"]["logs"].items()
                        if value >= goal(entry["habit"], on_date)
                    )
                else:
                    total += 1 if entry.get("done") else 0
            return total

        def schedule():
            pace = p.get("pace", "daily")
            check(pace in ("daily", "week", "month", "free"))
            quota = p.get("quota")
            if quota is not None:
                check(pace in ("week", "month") and type(quota) is int and 1 <= quota <= 99999 and p.get("goal") == 1)
                return {"pace": pace, "days": 1, "quota": quota}
            days = p.get("days") if pace in ("week","month") else 1
            check(type(days) is int and 1 <= days <= (7 if pace == "week" else 28))
            return {"pace": pace, "days": days, "quota": None}

        def award(on_date):
            if not any(a.get("slot") == slot and a.get("date") == on_date for a in room["awards"]):
                room["awards"].append(
                    {
                        "slot": slot,
                        "date": on_date,
                        "at": now,
                        "title": item["title"],
                        "name": user["name"],
                        "id": item["id"],
                    }
                )

        if act in ("join", "get", "visit", "hello"):
            pass
        elif act == "travel":
            check(p.get("origin") == user["island"] and any(x["slot"] != slot and x["island"] == p.get("destination") for x in room["people"]),409)
            check(any(a["slot"] == slot for a in room["awards"]),409)
            spent = user.get("spent", 0)
            check(p.get("spent") == spent and spent < 1 + score(slot),409)
            user["spent"] = spent + 1
        elif act == "rename":
            user["name"] = label(p.get("name"), 24)
        elif act in ("leave", "reset"):
            room["people"] = [person for person in room["people"] if person["slot"] != slot]
            room["items"] = [entry for entry in room["items"] if entry.get("owner") != slot]
            room["awards"] = [entry for entry in room["awards"] if entry.get("slot") != slot]
            self.run("DELETE FROM sessions WHERE id=?", (sid,))
            if not room["people"]:
                self.run("DELETE FROM rooms WHERE code=?", (code,))
                return None
        elif act in ("add", "habit"):
            created = {
                "id": str(uuid.uuid4()),
                "owner": slot,
                "title": label(p.get("title")),
                "ping": 0,
                "done": 0,
            }
            if act == "add":
                check(
                    isinstance(p.get("due"), int)
                    and not isinstance(p.get("due"), bool)
                    and 0 < p["due"] < 1e14
                )
                created["due"] = p["due"]
            else:
                created["habit"] = {
                    **schedule(),
                    "unit": label(p.get("unit"), 20),
                    "goal": number(p.get("goal"), 0.001),
                    "since": today,
                    "logs": {},
                    "goals": {},
                }
            room["items"].append(created)
        elif act == "ping":
            check(item is not None and item.get("owner") != slot, 403)
            item["ping"] = now
            item["from"] = slot
        elif act == "check":
            mine()
            check(not item.get("habit"))
            if "previous" in p:
                check(p["previous"] == item.get("done"), 409)
            item["done"] = 0 if item.get("done") else now
            if item["done"]:
                award(today)
        elif act == "editHabit":
            h = habit()
            item["title"] = label(p.get("title"))
            if "pace" in p:
                h.update(schedule())
            h["goals"][today] = number(p.get("goal"), 0.001)
            if h["logs"].get(today, 0) >= goal(h, today):
                award(today)
        elif act == "retire":
            habit()["retired"] = True
        elif act == "log":
            h = habit()
            on_date = p.get("date")
            check(isinstance(on_date, str) and re.fullmatch(r"\d{4}-\d\d-\d\d", on_date))
            try:
                parsed = date.fromisoformat(on_date)
            except ValueError:
                check(False)
            check(parsed.isoformat() == on_date)
            check(on_date >= h["since"] and on_date <= today)
            h["logs"][on_date] = number(p.get("value"))
            if p["value"] >= goal(h, on_date):
                award(on_date)
        elif act == "place":
            index = p.get("index")
            pos = p.get("pos")
            count = len(room["layout"])
            check(
                isinstance(index, int)
                and not isinstance(index, bool)
                and 0 <= index <= count
            )
            check(
                isinstance(pos, int)
                and not isinstance(pos, bool)
                and 0 <= pos < 3 * (count // 3 + 1)
            )
            if index == count:
                check(
                    score() >= 3 * (count + 1) + 2 * (count // 3)
                    and pos not in room["layout"],
                    409,
                )
                room["placedAt"].append(now)
                room["layout"].append(pos)
            else:
                other = room["layout"].index(pos) if pos in room["layout"] else -1
                if other >= 0:
                    room["layout"][other] = room["layout"][index]
                room["layout"][index] = pos
        else:
            check(False)

        if act in ("check", "log", "editHabit"):
            points = score()
            n = len(room["acquiredAt"])
            while points >= 3 * (n + 1) + 2 * (n // 3):
                room["acquiredAt"].append(now)
                n += 1
        if act != "get":
            self.run(
                "UPDATE rooms SET data=? WHERE code=?",
                (json.dumps(room, separators=(",", ":"), ensure_ascii=False), code),
            )
        if act in ("leave", "reset"):
            return None
        return {**room, "code": code, "side": slot, "today": today}

    def transaction(self, sid, payload):
        self.db.execute("BEGIN IMMEDIATE")
        try:
            result = self.apply(sid, payload)
            self.db.execute("COMMIT")
            return result
        except Exception:
            self.db.execute("ROLLBACK")
            raise

    def close(self):
        self.db.close()


CONTENT_TYPES = {
    "html": "text/html",
    "js": "text/javascript",
    "svg": "image/svg+xml",
    "css": "text/css",
}
PUBLIC_DIR = Path(__file__).resolve().parent / "public"
STATIC_PATH = re.compile(r"^/[\w./-]+\.(js|html|svg|css)$")
COOKIE_SESSION = re.compile(r"(?:^|; *)panopark=([0-9a-f]{64})(?:;|$)")


class Handler(BaseHTTPRequestHandler):
    application = None

    def log_message(self, *args):
        pass

    def send_json(self, status, value):
        body = json.dumps(value, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def reply(self, value):
        self.send_json(200, value)

    def fail(self, error):
        if isinstance(error, ApiError):
            status = error.status
        elif isinstance(error, FileNotFoundError):
            status = 404
        elif isinstance(error, (json.JSONDecodeError, UnicodeDecodeError)):
            status = 400
        else:
            status = 500
            print(f"request failed: {type(error).__name__}", file=sys.stderr)
        self.send_json(status, None)

    def do_HEAD(self):
        self.handle_request()

    def do_GET(self):
        self.handle_request()

    def do_POST(self):
        self.handle_request()

    def handle_request(self):
        try:
            path = urlsplit(self.path).path
            if path == "/api/health":
                check(self.command in ("GET", "HEAD"), 405)
                self.reply({"ok": True, "service": "panopark"})
                return
            if path != "/api":
                check(self.command in ("GET", "HEAD"), 405)
                name = "/index.html" if path == "/" else path
                check(bool(STATIC_PATH.fullmatch(name)) and ".." not in name, 404)
                data = (PUBLIC_DIR / name.lstrip("/")).read_bytes()
                self.send_response(200)
                self.send_header(
                    "Content-Type",
                    CONTENT_TYPES[name.rsplit(".", 1)[-1]] + "; charset=utf-8",
                )
                self.send_header("Content-Length", str(len(data)))
                self.send_header("Cache-Control", "no-store")
                self.end_headers()
                if self.command != "HEAD":
                    self.wfile.write(data)
                return

            check(
                self.command == "POST"
                and self.headers.get("content-type", "").split(";")[0] == "application/json",
                415,
            )
            origin = self.headers.get("origin")
            if origin:
                expected = os.environ.get("PUBLIC_ORIGIN") or (
                    ("https://" if origin.startswith("https:") else "http://")
                    + self.headers.get("host", "")
                )
                check(origin == expected, 403)
            length = int(self.headers.get("content-length") or 0)
            check(length <= 16384, 413)
            payload = json.loads(self.rfile.read(length))
            check(isinstance(payload, dict) and isinstance(payload.get("act"), str))

            sid = ""
            match = COOKIE_SESSION.search(self.headers.get("cookie", ""))
            if match:
                sid = match.group(1)
            set_cookie = None
            if payload["act"] == "join" and not self.application.query(
                "SELECT 1 FROM sessions WHERE id=?", (sid,)
            ):
                sid = secrets.token_hex(32)
                secure = (
                    bool(os.environ.get("PUBLIC_ORIGIN"))
                    or bool(origin and origin.startswith("https:"))
                )
                set_cookie = (
                    f"panopark={sid}; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000"
                    + ("; Secure" if secure else "")
                )
            result = self.application.transaction(sid, payload)
            body = json.dumps(result, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            if set_cookie:
                self.send_header("Set-Cookie", set_cookie)
            self.end_headers()
            self.wfile.write(body)
        except Exception as error:
            self.fail(error)


def service(path=None):
    return Application(path or os.environ.get("DB_PATH") or "park.sqlite")


def serve(path=None):
    Handler.application = service(path)
    port = int(
        os.environ.get("ATO_ENDPOINT_APP_HTTP_PORT")
        or os.environ.get("PORT")
        or 8080
    )
    server = HTTPServer((os.environ.get("HOST") or "0.0.0.0", port), Handler)
    try:
        server.serve_forever()
    finally:
        Handler.application.close()


if __name__ == "__main__":
    serve()
