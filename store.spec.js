const { test, expect } = require('@playwright/test');

async function login(page, user = 'standard_user') {
  await page.goto('/');
  await page.getByTestId('username').fill(user);
  await page.getByTestId('password').fill('secret_sauce'); // public demo password
  await page.getByTestId('login-button').click();
}

test('TC01 valid login', async ({ page }) => {
  await login(page);
  await expect(page).toHaveURL(/inventory/);
});

test('TC02 locked user is blocked', async ({ page }) => {
  await login(page, 'locked_out_user');
  await expect(page.getByTestId('error')).toContainText('locked out');
});

test('TC03 add to cart', async ({ page }) => {
  await login(page);
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
});

test('TC04 complete order', async ({ page }) => {
  await login(page);
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill('Test');
  await page.getByTestId('lastName').fill('User');
  await page.getByTestId('postalCode').fill('000000');
  await page.getByTestId('continue').click();
  await page.getByTestId('finish').click();
  await expect(page.getByTestId('complete-header')).toContainText('Thank you');
});

test('TC05 first name is required', async ({ page }) => {
  await login(page);
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
  await page.getByTestId('continue').click();
  await expect(page.getByTestId('error')).toContainText('First Name is required');
});

test('TC06 sort by price', async ({ page }) => {
  await login(page);
  await page.getByTestId('product-sort-container').selectOption('lohi');
  const prices = (await page.getByTestId('inventory-item-price').allTextContents())
    .map(t => Number(t.replace('$', '')));
  expect(prices.length).toBeGreaterThan(0);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
