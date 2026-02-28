import { expect, Page } from '@playwright/test';

export async function expectPageUrlToContain(page: Page, path: string): Promise<void> {
  await expect(page).toHaveURL(new RegExp(`${path}$`));
}
