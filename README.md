# QA Portfolio

Manual, API and automated testing samples against public practice sites, with dummy data only.

| Folder | What it shows |
|---|---|
| `docs/` | Test plan, test cases, bug report template |
| `tests/` | Playwright UI tests for saucedemo.com |
| `bruno/` | API tests for restful-booker.herokuapp.com |
| `triage-agent/` | Rule-based demo that matches reported issues to existing tickets |

## Run
    npm install && npx playwright install chromium
    npx playwright test
    cd bruno && npx @usebruno/cli run --env public
    cd ../triage-agent && python3 -m unittest
