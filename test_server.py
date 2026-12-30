"""Parity test for the Python staging API, mirroring test.js."""

import os
import secrets
import tempfile
import unittest

from server import ApiError, Application


class ApiTest(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.now = 1835362740000  # 2028-02-28T14:59:00Z
        self.app = Application(
            os.path.join(self.dir.name, "test.sqlite"), lambda: self.now
        )

    def tearDown(self):
        self.app.close()
        self.dir.cleanup()

    def call(self, sid, act, data=None, status=200):
        try:
            result = self.app.transaction(sid, {"act": act, **(data or {})})
        except ApiError as error:
            self.assertEqual(error.status, status, act)
            return None
        self.assertEqual(status, 200, act)
        return result

    def test_two_islands_permissions_shared_park_persistence_leap_day_and_reset(self):
        sid_a, sid_b, sid_c = (secrets.token_hex(32) for _ in range(3))
        code = self.call(sid_a, "join", {"name": "A"})["code"]
        room = self.call(sid_b, "join", {"name": "B", "code": code})
        self.assertNotEqual(room["people"][0]["island"], room["people"][1]["island"])

        item_id = self.call(sid_a, "add", {"title": "休む", "due": self.now})["items"][0]["id"]
        self.call(sid_b, "check", {"id": item_id}, 403)
        self.call(sid_b, "ping", {"id": item_id})
        other_code = self.call(sid_c, "join", {"name": "C"})["code"]
        self.call(sid_c, "ping", {"id": item_id}, 403)

        trip = dict(origin=room["people"][0]["island"], destination=room["people"][1]["island"], spent=0)
        self.call(sid_a, "travel", trip, 409)
        self.call(sid_a, "check", {"id": item_id, "previous": 0})
        self.assertEqual(self.call(sid_a, "travel", trip)["people"][0]["spent"], 1)
        self.call(sid_a, "travel", trip, 409)
        self.call(sid_a, "travel", dict(trip, spent=1))
        self.call(sid_a, "travel", dict(trip, spent=2), 409)
        self.call(sid_a, "check", {"id": item_id, "previous": 0}, 409)
        self.call(sid_a, "check", {"id": item_id})
        self.call(sid_a, "check", {"id": item_id})
        self.assertEqual(len(self.call(sid_b, "get")["awards"]), 1)

        habit = self.call(sid_b, "habit", {"title": "歩く", "goal": 3, "unit": "歩"})["items"][1]["id"]
        self.call(sid_b, "log", {"id": habit, "date": "2028-02-28", "value": 3})
        self.now += 120000
        state = self.call(
            sid_b, "log", {"id": habit, "date": "2028-02-29", "value": 4}
        )
        self.assertEqual(len(state["awards"]), 3)
        self.assertEqual(state["today"], "2028-02-29")
        self.call(
            sid_b, "log", {"id": habit, "date": "2028-02-30", "value": 1}, 400
        )
        self.assertEqual(state["acquiredAt"][0], self.now)

        self.now += 60000
        self.call(sid_a, "place", {"index": 0, "pos": 0})
        self.app.close()
        self.app = Application(
            os.path.join(self.dir.name, "test.sqlite"), lambda: self.now
        )
        self.assertEqual(self.call(sid_b, "get")["acquiredAt"][0], self.now - 60000)
        self.assertEqual(self.call(sid_b, "get")["placedAt"][0], self.now)

        self.call(sid_a, "reset")
        self.assertIsNone(self.call(sid_a, "get"))
        self.assertEqual(len(self.call(sid_b, "get")["awards"]), 2)
        self.call(sid_b, "leave")
        self.call(sid_a, "join", {"name": "A", "code": code}, 404)
        self.assertNotEqual(other_code, code)


if __name__ == "__main__":
    unittest.main()
