import { newE2EPage } from '@stencil/core/testing';

describe('mi-claro-user-validation-callback', () => {
  it('renders', async () => {
    const page = await newE2EPage();
    await page.setContent('<mi-claro-user-validation-callback></mi-claro-user-validation-callback>');

    const element = await page.find('mi-claro-user-validation-callback');
    expect(element).toHaveClass('hydrated');
  });

  it('accepts phone number input', async () => {
    const page = await newE2EPage();
    await page.setContent('<mi-claro-user-validation-callback></mi-claro-user-validation-callback>');

    const input = await page.find('mi-claro-user-validation-callback >>> .phone-input');
    await input.type('12345678');

    const value = await input.getProperty('value');
    expect(value).toBe('12345678');
  });

  it('filters non-numeric characters', async () => {
    const page = await newE2EPage();
    await page.setContent('<mi-claro-user-validation-callback></mi-claro-user-validation-callback>');

    const input = await page.find('mi-claro-user-validation-callback >>> .phone-input');
    await input.type('123abc456');

    const value = await input.getProperty('value');
    expect(value).toBe('123456');
  });

  it('shows loading state when validating', async () => {
    const page = await newE2EPage();
    await page.setContent('<mi-claro-user-validation-callback></mi-claro-user-validation-callback>');

    const input = await page.find('mi-claro-user-validation-callback >>> .phone-input');
    await input.type('12345678');

    const button = await page.find('mi-claro-user-validation-callback >>> .primary-button');
    await button.click();

    const spinner = await page.find('mi-claro-user-validation-callback >>> .spinner');
    expect(spinner).toBeTruthy();
  });
});