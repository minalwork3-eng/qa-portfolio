"""Rule-based issue triage demo. All data is made up."""
import re

STOP = {"the", "a", "an", "is", "on", "in", "to", "i", "my", "when", "and", "of", "not", "after"}

TICKETS = [
    {"id": 1, "title": "Payment fails with saved card at checkout"},
    {"id": 2, "title": "Search results do not load on mobile"},
    {"id": 3, "title": "Password reset email never arrives"},
]

def words(text):
    return set(re.findall(r"[a-z]+", text.lower())) - STOP

def triage(report, tickets=TICKETS, threshold=0.3):
    """Return the closest existing ticket, or propose a new one."""
    def score(t):
        a, b = words(report), words(t["title"])
        return len(a & b) / len(a | b) if a | b else 0
    best = max(tickets, key=score, default=None)
    if best and score(best) >= threshold:
        return {"action": "link", "ticket": best["id"]}
    return {"action": "create", "title": report.strip()}

if __name__ == "__main__":
    for msg in ["Checkout payment fails with my saved card", "App crashes when uploading a photo"]:
        print(msg, "->", triage(msg))
