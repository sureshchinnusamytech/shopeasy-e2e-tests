import { createBdd, test } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

const { Given, When, Then } = createBdd(test);

Given('the ShopEasy catalog is open', async ({ page }) => {
  await new SearchPage(page).open();
});

Given('the demo fault is set to Success', async ({ page }) => {
  await new SearchPage(page).setSuccessState();
});

Given('the ShopEasy app is available', async ({ page }) => {
  await page.goto('/');
});

When('I search for {string}', async ({ page }, keyword: string) => {
  await new SearchPage(page).search(keyword);
});

When('I select the {string} category', async ({ page }, category: string) => {
  await new SearchPage(page).selectCategory(category);
});

When('I set the minimum price to {string}', async ({ page }, price: string) => {
  await new SearchPage(page).setMinimumPrice(price);
});

When('I set the maximum price to {string}', async ({ page }, price: string) => {
  await new SearchPage(page).setMaximumPrice(price);
});

When('I select the {string} minimum rating', async ({ page }, rating: string) => {
  await new SearchPage(page).selectMinimumRating(rating);
});

When('I enable the in-stock-only filter', async ({ page }) => {
  await new SearchPage(page).enableInStockOnly();
});

When('I sort by {string}', async ({ page }, sort: string) => {
  await new SearchPage(page).sortBy(sort);
});

When('I open the {string} product', async ({ page }, title: string) => {
  await new SearchPage(page).openProduct(title);
});

When('I navigate to the unknown product {string}', async ({ page }, url: string) => {
  await page.goto(url);
});

When('I activate {string}', async ({ page }, name: string) => {
  await page.getByRole('link', { name, exact: true }).click();
});

Then('the catalog should show 1 matching product', async ({ page }) => {
  await new SearchPage(page).expectCatalogCount(1);
});

Then('the catalog should show 0 matching products', async ({ page }) => {
  await new SearchPage(page).expectCatalogCount(0);
});

Then('the result should contain {string}', async ({ page }, title: string) => {
  await expect(page.getByRole('heading', { name: title })).toBeVisible();
});

Then('the catalog should show only {string}, {string}, {string}, and {string}', async ({ page }, t1: string, t2: string, t3: string, t4: string) => {
  for (const title of [t1, t2, t3, t4]) {
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
  await expect(page.locator('article')).toHaveCount(4);
});

Then('every displayed product price should be between 30 and 50', async ({ page }) => {
  const prices = await new SearchPage(page).displayedPrices();
  expect(prices).not.toHaveLength(0);
  expect(prices.every(price => price >= 30 && price <= 50)).toBeTruthy();
});

Then('the catalog should show {string}, {string}, and {string}', async ({ page }, t1: string, t2: string, t3: string) => {
  for (const title of [t1, t2, t3]) {
    await expect(page.getByRole('heading', { name: title, exact: true })).toBeVisible();
  }
});

Then('the catalog should show {string} and {string}', async ({ page }, t1: string, t2: string) => {
  await expect(page.getByRole('heading', { name: t1, exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: t2, exact: true })).toBeVisible();
  await expect(page.locator('article')).toHaveCount(2);
});

Then('no out-of-stock Electronics product should be displayed', async ({ page }) => {
  await expect(page.getByText('Out of stock', { exact: true })).toHaveCount(0);
});

Then('the Electronics prices should be in ascending order', async ({ page }) => {
  const prices = await new SearchPage(page).displayedPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Then('the Electronics prices should be in descending order', async ({ page }) => {
  const prices = await new SearchPage(page).displayedPrices();
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

Then('the catalog should remain available with the selected Rating mode', async ({ page }) => {
  await expect(page.getByRole('combobox', { name: 'Sort' })).toHaveValue('rating');
  await expect(page.locator('article')).not.toHaveCount(0);
});

Then('the catalog should remain available with the selected Relevance mode', async ({ page }) => {
  await expect(page.getByRole('combobox', { name: 'Sort' })).toHaveValue('relevance');
  await expect(page.locator('article')).not.toHaveCount(0);
});

Then('the product title should be {string}', async ({ page }, title: string) => {
  await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
});

Then('the product image should be visible', async ({ page }) => {
  await expect(page.getByRole('img').first()).toBeVisible();
});

Then('the product description should be {string}', async ({ page }, description: string) => {
  await expect(page.getByText(description, { exact: true })).toBeVisible();
});

Then('the product price should be {string}', async ({ page }, price: string) => {
  await expect(page.getByText(price, { exact: true })).toBeVisible();
});

Then('the product should show {string}', async ({ page }, status: string) => {
  await expect(page.getByText(status, { exact: true })).toBeVisible();
});

Then('Add to Cart should be disabled', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Add to Cart' })).toBeDisabled();
});

Then('I should see {string}', async ({ page }, text: string) => {
  await expect(page.getByText(text, { exact: true }).first()).toBeVisible();
});

Then('the {string} recovery link should be visible', async ({ page }, name: string) => {
  await expect(page.getByRole('link', { name, exact: true })).toBeVisible();
});

Then('I should be on the ShopEasy catalog', async ({ page }) => {
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { name: 'ShopEasy Catalog' })).toBeVisible();
});
