# GreenKart (Rahul Shetty) — Comprehensive Test Plan

## Executive summary
This test plan covers the GreenKart practice site hosted at http://www.rahulshettyacademy.com/seleniumPractise/#/ ("GreenKart"). The site is a demo e‑commerce app for vegetables and fruits, intended for automation practice. The plan captures critical user journeys, edge cases, negative tests, and suggestions for converting scenarios into Playwright automation.

Scope:
- Browse and search products
- Add to cart, modify cart contents
- Checkout flow (cart to order summary)
- Offers / Top Deals link behavior
- Search input validation and filtering
- Cart counter and price calculations

Assumptions & test environment:
- Start each scenario with a clean browser session unless otherwise noted.
- Use Chrome/Chromium (Playwright's chromium) as default; cross‑browser checks with Firefox/WebKit later.
- No real payment processing on this demo site; test up to cart/checkout page behaviors.
- Use the site’s hash‑based routes (e.g., `#/offers`) to reach specific pages.

## Primary user journeys
1. Home page load and elements
2. Search & filter products
3. Add items to cart and update quantity
4. Cart summary and calculation verification
5. Top Deals / offer link navigation (external/internal)
6. Basic negative tests (invalid search, rapid add/remove, offline behavior)

## Test data patterns
- Search terms: valid product substrings (e.g., "ca", "coriander", "Tomato"), invalid/random ("xyz123").
- Quantities: default (1), update (2, 10), boundary (0, negative inputs — if accessible).

---

## Scenarios

### 1. Homepage smoke test
Assumption: fresh session
Steps:
1. Open `http://www.rahulshettyacademy.com/seleniumPractise/#/`.
2. Verify header text "GREENKART" is visible.
3. Verify search box with placeholder "Search for Vegetables and Fruits" exists.
4. Verify Cart summary shows "Items : 0" and "Price : 0" initially.

Expected results:
- All elements present and visible. No JS errors prevent basic UI rendering.

Success criteria: basic site load and main controls visible.

---

### 2. Search happy path
Assumption: fresh session
Steps:
1. In the search box, type "ca" (a substring that matches multiple products, e.g., "Carrot", "Capsicum").
2. Verify product grid updates to show matching items only.
3. Verify number of visible products > 0 and product names contain the search substring.
4. Click "ADD TO CART" (or the product's add button) for the first visible product.

Expected results:
- Filtering works (non-matching products hidden), add button is clickable and increments cart.

Edge cases:
- Search a nonsense string `asdfasdf` — expect no items and a visible empty state.
- Search with uppercase/lowercase mix to check case-insensitivity.

---

### 3. Add to cart and update count
Assumption: fresh session
Steps:
1. Search for a product, add one item to the cart.
2. Verify header Cart counter changes from 0 to 1 and Price updates accordingly.
3. Add the same product again (either by clicking add on product page or increasing quantity if UI provides) and verify Items increments and Price recalculates.
4. Click the cart icon/link to view cart details (if a modal or a separate page appears).

Expected results:
- Items and Price counters reflect accurate totals.

Edge cases:
- Rapidly click add multiple times to check for debounce or duplicate request handling.

---

### 4. Cart calculation verification
Assumption: one or more items added to cart
Steps:
1. Add two different products with known unit prices.
2. Verify cart shows each product line with unit price, quantity (default 1), and line total.
3. Verify cart total equals sum of line totals.
4. Update quantity of a line to 3 (if quantity control exists) and verify line total and cart total update correctly.

Expected results:
- Arithmetic is correct and consistent with displayed unit prices.

---

### 5. Remove item from cart
Steps:
1. Add a product to the cart.
2. Open cart details and remove the product.
3. Verify that the item is removed, Items counter returns to previous value (or 0) and Price updates.

Expected results:
- Cart removal works and totals are accurate.

---

### 6. Offers / Top Deals navigation
Steps:
1. Click the "Top Deals" link in header.
2. Verify that the page navigates to `#/offers` or opens the deals page.
3. If a separate page opens, verify product comparison and add-to-cart functionality on offers page.

Expected results:
- Deals page opens and functions mirror the main product listing where expected.

---

### 7. Checkout/Place Order partial flow
Notes: demo site may not have a full payment flow; test up to order submission.
Steps:
1. Add item(s) to cart and click cart button.
2. Proceed to checkout (if the site has a checkout action) and fill any required form fields with test data.
3. Verify a confirmation message appears or site acknowledges the order request.

Expected results:
- Flow proceeds as far as the demo allows; no unhandled JS errors.

---

### 8. Negative tests and robustness
- Search injection characters (e.g., `"<script>"`) — ensure no script execution or error dialogues.
- Test very long search strings and verify graceful handling.
- Simulate network offline during add-to-cart and ensure UI surfaces error or retry.
- Add same product repeatedly to hit potential quantity limits.

---

## Automation notes & selectors
- The site heavily uses React DOM keys and simple CSS selectors. Use stable CSS selectors like product card container and inner text match for product names.
- Prefer selecting by visible product name text and traversing to the add button rather than brittle XPath relying on indexes.

Example Playwright starter selector patterns:
- Search input: `input.search-key` or `input[placeholder*="Search for Vegetables"]`
- Product cards: `.products .product` (then `.product h4` for title, `.product .product-action button` for add)
- Cart: `a.cart` or header table cells for Items/Price counters

## Prioritization
1. Search/filter + add to cart (most used and stable for automation demos)
2. Cart calculations + quantity updates
3. Remove and cart persistence
4. Offers flow

## Deliverables
- Saved here: `tests/plans/greenkart_test_plan.md` in the repo.
- Next optional step: I can generate Playwright test skeletons (JS/TS) for the top 3 scenarios. Tell me whether you prefer JS or TS and which scenarios to convert to automation.

---

## Contact
Tell me which scenarios to automate first and whether to use JavaScript or TypeScript; I'll generate starter Playwright tests and run them locally.