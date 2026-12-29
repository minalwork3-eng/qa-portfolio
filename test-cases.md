# Test cases

| ID | Priority | Scenario | Steps | Expected |
|---|---|---|---|---|
| TC01 | High | Valid login | Log in as standard_user | Product list opens |
| TC02 | High | Locked user | Log in as locked_out_user | Error says user is locked out |
| TC03 | High | Add to cart | Add one item | Cart badge shows 1 |
| TC04 | High | Complete order | Add item, check out, fill details, finish | Thank-you message |
| TC05 | Medium | Required field | Continue checkout with empty form | First name error |
| TC06 | Medium | Price sort | Sort low to high | Prices ascend |
