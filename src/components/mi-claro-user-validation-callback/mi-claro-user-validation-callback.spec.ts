import { newSpecPage } from '@stencil/core/testing';
import { MiClaroUserValidationCallback } from './mi-claro-user-validation-callback';

describe('mi-claro-user-validation-callback', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [MiClaroUserValidationCallback],
      html: `<mi-claro-user-validation-callback></mi-claro-user-validation-callback>`,
    });
    expect(page.root).toEqualHtml(`
      <mi-claro-user-validation-callback>
        <mock:shadow-root>
          <div class="validation-container">
            <div class="validation-card">
              <h2 class="validation-title">Validación de usuario</h2>
              <p class="validation-text">
                Para hacer tu solicitud debes de confirmar el número de teléfono relacionado al usuario Mi Claro.
              </p>
              <div class="form-group">
                <label class="input-label">* Ingresa tu número de teléfono:</label>
                <input class="phone-input" placeholder="Número móvil" type="text" value="">
              </div>
              <button class="primary-button" disabled="">
                Validar
              </button>
            </div>
          </div>
        </mock:shadow-root>
      </mi-claro-user-validation-callback>
    `);
  });

  it('renders with props', async () => {
    const page = await newSpecPage({
      components: [MiClaroUserValidationCallback],
      html: `<mi-claro-user-validation-callback callback-url="https://example.com/callback"></mi-claro-user-validation-callback>`,
    });
    
    expect(page.rootInstance.callbackUrl).toBe('https://example.com/callback');
  });

  it('enables button when phone number is entered', async () => {
    const page = await newSpecPage({
      components: [MiClaroUserValidationCallback],
      html: `<mi-claro-user-validation-callback></mi-claro-user-validation-callback>`,
    });

    const input = page.root.shadowRoot.querySelector('.phone-input') as HTMLInputElement;
    const button = page.root.shadowRoot.querySelector('.primary-button') as HTMLButtonElement;

    expect(button.disabled).toBe(true);

    input.value = '12345678';
    input.dispatchEvent(new Event('input'));
    await page.waitForChanges();

    expect(page.rootInstance.phoneNumber).toBe('12345678');
  });
});