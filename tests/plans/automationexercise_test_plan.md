# AutomationExercise.com — Comprehensive Test Plan

## Executive summary
This document provides a comprehensive test plan for https://www.automationexercise.com. It maps primary user journeys for an e‑commerce practice site and provides step‑by‑step test scenarios suitable for manual or automated execution. Each scenario includes a clear starting state (assume a blank/fresh state), numbered steps, expected results, success/failure criteria, and edge/negative test cases.

Target audience: QA engineers, automation engineers, product managers.

Scope: functional tests for UI flows, forms, cart/checkout, product browsing, search/filter, authentication (signup/login), contact & subscription, and miscellaneous UI/UX checks. This plan assumes no back‑end modification; it focuses on behavior visible on the public site.

## Test environment & assumptions
- Always start each scenario from a clean browser session (clear cookies/localStorage) unless the scenario requires an authenticated or preseeded state.
- Use the latest stable Chrome/Chromium or Firefox for cross‑browser checks; start with Chromium as default.
- Test data: use distinct email addresses for signup flows (e.g., test+timestamp@example.com) to avoid collisions with preexisting accounts.
- The site is public test/demo; some flows (payments) may be faked or redirect to third‑party pages — test to the point the site invokes the external flow.
- Accessibility and performance tests are out of scope for this plan but can be added later.

## Primary user journeys (critical paths)
1. Browse products (homepage -> product details)
2. Search & filter products
3. Add products to cart and modify cart
4. Signup / Login and view account
5. Checkout (guest and logged in)
6. Contact us / Support message
7. Subscribe to newsletter
8. View test cases / API list / Video tutorials

## Test data patterns
- Valid email: `qa+<epoch>@example.com`
- Invalid emails: `plainaddress`, `user@.com`, `user@domain` (missing TLD)
- Passwords: valid (8+ chars), invalid (short, whitespace only)
- Names and addresses: normal length, boundary (255 chars), special chars

---

## Scenarios

### 1. Homepage smoke check
Assumption: fresh session, navigate to root `/`
Steps:
1. Open `https://www.automationexercise.com/`.
2. Verify main navigation is visible: Home, Products, Cart, Signup / Login, Test Cases, API Testing, Video Tutorials, Contact us.
3. Verify hero headings: "AutomationExercise" and "Full‑Fledged practice website for Automation Engineers" are present.
4. Scroll through page. Verify product cards (multiple) show image, price, product title and "Add to cart" / "View Product" controls.

Expected results:
- Page loads within reasonable time and main nav items are present.
- At least 6 product cards are visible in "Features Items".
- Clicking "View Product" navigates to `/product_details/<id>`.

Success criteria: All checks above pass.
Failure: Missing nav, broken links, or product cards missing images or titles.

---

### 2. Signup happy path
Assumption: fresh session, no existing account for the test email
Steps:
1. Click "Signup / Login" in the main nav.
2. On the Signup form, enter name: `QA Tester`, email: `qa+<timestamp>@example.com` and submit.
3. Fill the account details if the site shows a multi‑step signup (password, address, etc.) and submit.
4. Verify account creation success message and that the user is redirected to a profile page or stays logged in.
5. Verify top nav now shows a logout or user account link.

Expected results:
- Successful signup message and a logged‑in state.
- Able to access account details page.

Edge/negative tests:
- Try signing up with an already used email — expect a friendly error (email already exists).
- Submit with invalid email format — expect validation messages.
- Submit with missing required fields — expect field‑level validation.

Success criteria: Account created with new email; site prevents duplicate or invalid emails.
Failure: Signup silently fails, crashes, or allows duplicate accounts.

---

### 3. Login and session persistence
Assumption: valid account exists (use account from scenario 2 or a known test account)
Steps:
1. Click "Signup / Login".
2. Enter registered email and password, submit.
3. Verify successful login (welcome text or account link visible).
4. Refresh the page and verify the user stays logged in.
5. Click logout; verify session ends and account links revert to "Signup / Login".

Expected results:
- Login succeeds, session persists across refresh, logout clears session.

Edge cases:
- Wrong password shows correct error.
- Long email and password corner cases.

Success: login flow robust; session management predictable.

---

### 4. Search product (happy path + edge cases)
Assumption: fresh session
Steps:
1. Identify and use the site's search control (top nav or page search box) and search for a known product name (e.g., "Blue Top" or "T‑Shirt").
2. Verify results list contains matching products. Click a result to open the product detail page.
3. On the product detail page, verify product title, price, description, and "Add to cart" button.

Edge cases:
- Search for nonsense string (e.g., `asdfghjkl`) — UI should show "No products found" or similar.
- Search with SQL/JS characters to ensure input is sanitized — expect no execution or visible errors.
- Very long search string — site should handle or truncate gracefully.

Expected results:
- Relevant results for valid search; graceful handling for invalid/empty search.

---

### 5. Add to cart, update quantity, remove item
Assumption: product detail page available
Steps:
1. From homepage or search results, click "View Product" on a product.
2. On product page, set quantity to 2 (if quantity control present) and click "Add to cart".
3. Navigate to the Cart (`/view_cart`) via nav link.
4. Verify item appears with correct title, unit price, quantity, and total price.
5. Update quantity (e.g., to 3) and verify price updates accordingly.
6. Remove item and verify cart becomes empty.
7. Attempt checkout with empty cart — expect the site to prevent continuation or show a message.

Edge cases:
- Add more items than available stock (if stock enforcement exists) — expect error or limit.
- Add same product twice from different pages — verify quantities accumulate correctly.

Expected results:
- Price calculations correct; cart UI reflects updates and allows removal.

---

### 6. Checkout (guest checkout)
Assumption: Cart contains at least one product; user not logged in
Steps:
1. Open Cart and click "Proceed To Checkout" (or similar).
2. Complete the billing/shipping form with valid test data.
3. If there is a payment page, verify redirection to payment provider or a simulated payment screen. Do not enter real card details; use test values if the site provides them.
4. Submit order and verify an order confirmation page with order number appears.

Edge cases:
- Try to checkout with missing required address fields — expect validation.
- Enter invalid email in checkout — expect validation.

Expected results:
- Checkout flow continues to confirmation; guest checkout works or the site asks to login/register with clear messaging.

Notes: If payment is external, assert only up to handoff to the external provider.

---

### 7. Checkout (logged‑in user)
Assumption: user is logged in and cart has items
Steps:
1. Login, add items to cart.
2. Proceed to checkout; verify saved address autopopulates (if the account stores address).
3. Complete order and verify order record/confirmation.

Expected results:
- Logged‑in checkout uses account data and succeeds similarly to guest.

---

### 8. Contact us form
Assumption: fresh session
Steps:
1. Click "Contact us" in the main nav.
2. Fill the contact form: name, email, subject, message.
3. Submit the form.

Expected results:
- Success/thank you message displayed (or email confirmation). Errors for bad email or empty required fields.

Edge cases:
- Submit empty form — expect validation.
- Long message body (e.g., 4000 chars) — ensure it’s accepted or gracefully rejected with message.

---

### 9. Newsletter subscription
Assumption: homepage visible
Steps:
1. In the Subscription section, enter a valid email and submit.
2. Verify a subscription success message.

Edge cases:
- Use an invalid email — expect validation.
- Try subscribing an already-subscribed email — expect a friendly message.

---

### 10. Product detail & image gallery
Assumption: product details page (e.g., `/product_details/1`)
Steps:
1. Click "View Product" for a product.
2. Verify price, description, product code, category, and related products (if shown).
3. Click on product images to open gallery/lightbox; verify image enlarges and navigation works.

Expected results:
- Product metadata present and images accessible.

---

### 11. Brand & category filters
Assumption: homepage or category list
Steps:
1. From sidebar, click a brand link (e.g., "Polo").
2. Verify the products listing updates to show only that brand's products.
3. Click a category (Women/Men/Kids) and verify filtering.

Edge cases:
- Combine filters (brand + category) and expect the intersection.
- Click a brand that has 0 products (if applicable) — expect an empty state.

Expected results:
- Filters apply correctly and UI reflects the filtered set.

---

### 12. Cart persistence across sessions
Assumption: cart contains items, user not logged in
Steps:
1. Add item(s) to cart.
2. Close browser tab, open a new tab to the site.
3. Verify whether cart contents persist (depends on site behavior: localStorage/session/cookies).

Expected results:
- Document the behavior; ensure it is consistent and reasonable.

---

### 13. Test Cases & API Testing pages (link correctness)
Assumption: fresh session
Steps:
1. Click "Test Cases" nav link and verify content and links.
2. Click "API Testing" and verify the list of APIs or documentation is accessible.

Expected results:
- Pages load and links are functional.

---

### 14. Video Tutorials link (external link)
Steps:
1. Click "Video Tutorials" — expect it to open YouTube channel link.
2. Verify it opens a new tab/window and the target URL is `https://www.youtube.com/c/AutomationExercise`.

Expected results:
- External link opens correctly.

---

### 15. Accessibility quick checks (basic)
Steps:
1. Verify all clickable items have discernible text (no empty links).
2. Tab through the main nav items and ensure focus order is logical.
3. Check images have alt text (product images should have alt attributes where possible).

Expected results:
- Basic a11y best practices observed.

---

## Error handling and validation test ideas (negative test cases)
- Submit forms with SQL/JS injection characters to ensure no visible execution or informative errors.
- Upload invalid file type (if any file upload control exists on contact form or elsewhere) and confirm rejection.
- Force network offline during checkout step and verify UI shows retry/timeout messages.
- Test very slow responses (use throttling) and ensure spinners/messages appear.

## Prioritization and suggested execution order
1. Homepage smoke and navigation tests (fast, high value)
2. Signup/Login and session management
3. Add to cart / Cart modification / Price calculations
4. Checkout guest & logged in
5. Search & filters
6. Contact/Subscription
7. External links & other pages
8. Edge cases and negative tests

## Test checklist for automation (selectors & pitfalls)
- Use stable selectors like product id in URL (`/product_details/<id>`) or ARIA names.
- Avoid relying on visual text that might change; prefer structural selectors (data attributes if present).
- For flaky areas (ads/iframes), isolate by waiting for core elements (product grid, nav) and ignoring ad iframes.

## Deliverables
- This Markdown test plan saved to `tests/plans/automationexercise_test_plan.md` in the repository.
- Optional next steps: convert scenarios to automated Playwright tests (I can generate starter tests for the top 4 scenarios).

---

## Contact
If you'd like, I can: generate Playwright test skeletons for the high‑priority scenarios, or convert sections into a TestRail/Testray CSV. Tell me which you'd prefer next.