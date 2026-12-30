import { Page, expect } from '@playwright/test';

export class SearchPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('/');
  }

  async search(keyword: string) {
    await this.page.getByRole('textbox', { name: 'Search products' }).fill(keyword);
    await this.page.getByRole('button', { name: 'Search', exact: true }).click();
  }

  async selectCategory(category: string) {
    await this.page.getByRole('combobox', { name: 'Category' }).selectOption({ label: category });
  }

  async setMinimumPrice(price: string) {
    await this.page.getByRole('spinbutton', { name: 'Min price' }).fill(price);
  }

  async setMaximumPrice(price: string) {
    await this.page.getByRole('spinbutton', { name: 'Max price' }).fill(price);
  }

  async selectMinimumRating(rating: string) {
    await this.page.getByRole('combobox', { name: 'Minimum rating' }).selectOption({ label: rating });
  }

  async enableInStockOnly() {
    await this.page.getByRole('checkbox', { name: 'In stock only' }).check();
  }

  async sortBy(sort: string) {
    await this.page.getByRole('combobox', { name: 'Sort' }).selectOption({ label: sort });
  }

  async openProduct(title: string) {
    await this.page.getByRole('link', { name: title, exact: true }).click();
  }

  productCards() {
    return this.page.locator('article');
  }

  async displayedTitles() {
    return this.productCards().getByRole('heading').allTextContents();
  }

  async displayedPrices() {
    const prices = await this.productCards().locator('p').evaluateAll(elements =>
      elements.map(element => element.textContent?.trim()).filter(text => text?.startsWith('$'))
    );
    return prices.map(price => Number((price as string).replace('$', '')));
  }

  async expectCatalogCount(count: number) {
    await expect(this.page.getByText(`${count} products`, { exact: true })).toBeVisible();
  }

  async setSuccessState() {
    await this.page.getByRole('combobox', { name: 'Endpoint fault' }).selectOption({ label: 'Success' });
  }
}
