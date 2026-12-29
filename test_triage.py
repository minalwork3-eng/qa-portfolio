import unittest
from triage import triage

class TriageTest(unittest.TestCase):
    def test_links_duplicate(self):
        self.assertEqual(triage("Checkout payment fails with my saved card"), {"action": "link", "ticket": 1})

    def test_creates_new(self):
        self.assertEqual(triage("App crashes when uploading a photo")["action"], "create")

    def test_no_tickets(self):
        self.assertEqual(triage("Anything", [])["action"], "create")

if __name__ == "__main__":
    unittest.main()
