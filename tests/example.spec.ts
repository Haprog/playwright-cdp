import {
  chromium,
  expect,
  test,
  type Browser,
  type BrowserContext,
  type Page
} from '@playwright/test';

test.describe('Tauri tests via CDP', () => {
  let browser: Browser;
  let context: BrowserContext;
  let page: Page;

  test.beforeAll(async () => {
    browser = await chromium.connectOverCDP(process.env.CDP_ENDPOINT_URL!);
    context = browser.contexts()[0];
    page = context.pages()[0];
    console.log(`page URL: ${page.url()}`);
  });

  test.afterAll(async () => {
    await page.reload(); // clean state after tests
    await browser.close();
    (context as any) = undefined;
    (page as any) = undefined;
  });

  test.beforeEach(async () => {
    // make sure each test starts from a clean state
    await page.reload();
  });

  test('to have correct page title', async () => {
    await expect(page).toHaveTitle(/Tauri App/);
  });

  test('to have no greet message by default', async () => {
    await expect(page.getByText('Hello, ')).not.toBeVisible();
  });

  test('to show greet message', async () => {
    await page.getByPlaceholder(/Enter a name/).fill('TheUser');
    await page.getByRole('button', { name: 'Greet' }).click();
    await expect(page.getByText('Hello, TheUser!')).toBeVisible();
  });
});
