import { Component, Prop, State, h, Event, EventEmitter } from '@stencil/core';
import { OtpValidationResponse, OtpCodeValidationResponse } from '../../types';
import { getEnvironmentConfig } from '../../config/environments';
import { MockService } from '../../services/mockService';

@Component({
  tag: 'mi-claro-user-validation-callback',
  styleUrl: 'mi-claro-user-validation-callback.css',
  shadow: true,
})
export class MiClaroUserValidationCallback {
  @Prop() callbackUrl: string;
  @Prop() environment?: 'production' | 'uat' | 'dss' | 'dev' | 'uat3' | 'dev9' = 'production';
  @Prop() useMockApi: boolean = false;

  @State() callbackUrlAfterInitialInteraction: string = '';
  @State() phoneNumber: string = '';
  @State() mockDelay: number = 2000;
  @State() isLoading: boolean = false;
  @State() showOtpModal: boolean = false;
  @State() otpValues: string[] = ['', '', '', '', '', ''];
  @State() isValidatingOtp: boolean = false;
  @State() phoneLastDigits: string = '';
  @State() errorMessage: string = '';
  @State() successMessage: string = '';
  @State() isResendingCode: boolean = false;
  @State() showErrorModal: boolean = false;
  @State() errorModalMessage: string = '';

  @Event() validationComplete: EventEmitter<{ success: boolean; token?: string }>;
  @Event() validationError: EventEmitter<{ error: string }>;

  private otpInputRefs: HTMLInputElement[] = [];

  private extractTokenFromUrl = (url: string): string | null => {
    try {
      const urlObj = new URL(url);
      return urlObj.searchParams.get('token');
    } catch (error) {
      console.error('Error extracting token from URL:', error);
      return null;
    }
  };

  private handleCloseErrorModal = () => {
    this.showErrorModal = false;
    this.errorModalMessage = '';
    this.isValidatingOtp = false;
    this.isResendingCode = false;
  };

  private handlePhoneInput = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/\D/g, '');
    this.phoneNumber = value;
    input.value = value;
  };

  private handleValidatePhone = async () => {
    if (!this.phoneNumber || this.phoneNumber.length < 8) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    try {
      let data: OtpValidationResponse;

      if (this.useMockApi) {
        // Use mock service
        const delay = this.mockDelay || 2000;
        data = await MockService.mockGetValidationCode(this.phoneNumber, this.callbackUrl, delay);
        console.log('Mock API Response:', data);
      } else {
        // Use real API
        const config = getEnvironmentConfig(this.environment);
        const response = await fetch(`${config.baseUrl}/api/auth/GetValidationCodeCallback`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            urlCallback: this.callbackUrl,
            subscriber: this.phoneNumber
          })
        });

        if (!response.ok) {
          console.log('RESPONSE NOT OK', response);
          const errorText = await response.text();
          throw new Error(`Error ${response.status}: ${errorText || 'Failed to send validation code'}`);
        }

        data = await response.json();

        // Check if the API returned an error
        if (data.hasError) {
          console.log('DATA HAS ERROR', data);
          throw new Error(data.errorDisplay || data.errorDesc || 'Error sending validation code');
        }

        console.log('Real API Response:', data);
        const urlObj = new URL(data.url);
        console.log('urlObj:', urlObj);
        const callbackUrl = urlObj.searchParams.get('callbackUrl');
        console.log('callbackUrl:', callbackUrl);

        if (callbackUrl) {
          // Limpiar la URL del callback removiendo parámetros
          const cleanCallbackUrl = callbackUrl.split('?')[0];

          // Reemplazar directamente en la URL original
          this.callbackUrlAfterInitialInteraction = data.url.replace(
            /callbackUrl=[^&]*/,
            `callbackUrl=${cleanCallbackUrl}`
          );
        } else {
          this.callbackUrlAfterInitialInteraction = data.url;
        }
      }

      // Success - show success message and OTP modal
      this.successMessage = data.errorDisplay || 'Su código de seguridad fue enviado vía mensaje de texto';
      this.phoneLastDigits = this.phoneNumber.slice(-4);
      this.showOtpModal = true;

    } catch (error) {
      console.log('CATCH ERROR', error);
      console.error('Error validating phone:', error);
      this.errorMessage = error instanceof Error ? error.message : 'Error validating phone number';
      this.validationError.emit({
        error: this.errorMessage
      });
    } finally {
      this.isLoading = false;
    }
  };

  private handleOtpInput = (index: number, event: Event) => {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/\D/g, '');

    if (value.length > 1) {
      input.value = value[0];
      return;
    }

    const newOtpValues = [...this.otpValues];
    newOtpValues[index] = value;
    this.otpValues = newOtpValues;

    // Auto-focus next input
    if (value && index < 5) {
      this.otpInputRefs[index + 1]?.focus();
    }
  };

  private handleOtpKeyDown = (index: number, event: KeyboardEvent) => {
    if (event.key === 'Backspace' && !this.otpValues[index] && index > 0) {
      this.otpInputRefs[index - 1]?.focus();
    }
  };

  private handleOtpPaste = (event: ClipboardEvent) => {
    event.preventDefault();
    const pastedData = event.clipboardData?.getData('text/plain') || '';
    const digits = pastedData.replace(/\D/g, '').slice(0, 6);

    const newOtpValues = [...this.otpValues];
    for (let i = 0; i < digits.length; i++) {
      newOtpValues[i] = digits[i];
    }
    this.otpValues = newOtpValues;

    // Focus the next empty input or the last one
    const nextEmptyIndex = newOtpValues.findIndex(val => !val);
    if (nextEmptyIndex !== -1) {
      this.otpInputRefs[nextEmptyIndex]?.focus();
    } else {
      this.otpInputRefs[5]?.focus();
    }
  };

  private handleContinue = async () => {
    const otpCode = this.otpValues.join('');
    if (otpCode.length !== 6) {
      return;
    }

    this.isValidatingOtp = true;

    try {
      let data: OtpCodeValidationResponse;

      if (this.useMockApi) {
        // Use mock service
        const delay = this.mockDelay || 2000;
        data = await MockService.mockValidateOtpCode(this.phoneNumber, this.callbackUrl, otpCode, delay);

        window.open(data.urlCallback, '_self');
        console.log('Mock OTP Validation Response:', data);
      } else {
        // Use real API
        const config = getEnvironmentConfig(this.environment);
        const response = await fetch(`${config.baseUrl}/api/auth/validateCodeCallBack`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            urlCallback: this.callbackUrlAfterInitialInteraction + '?',
            Subscriber: this.phoneNumber,
            code: otpCode
          }),
        });

        if (!response.ok) {
          console.log('OTP RESPONSE NOT OK', response);
          const errorText = await response.text();
          throw new Error(`Error ${response.status}: ${errorText || 'Failed to validate OTP code'}`);
        }

        data = await response.json();

        // Check if the API returned an error
        if (data.hasError) {
          console.log('OTP DATA HAS ERROR', data);
          this.errorModalMessage = data.errorDisplay || data.errorDesc || 'Error validating OTP code';
          this.showErrorModal = true;
          return;
        }
        console.log('Real OTP Validation Response:', data);
        const urlObj = new URL(data.urlCallback);
        const callbackUrl = urlObj.searchParams.get('callbackUrl');

        if (!callbackUrl) {
          throw new Error('Callback URL no encontrada en la respuesta');
        }

        // Extraer subscriber y account de la URL principal
        const subscriber = urlObj.searchParams.get('subscriber');
        const account = urlObj.searchParams.get('account');

        // Construir la URL final con todos los parámetros
        const finalCallbackUrl = new URL(callbackUrl);
        if (subscriber) {
          finalCallbackUrl.searchParams.set('subscriber', subscriber);
        }
        if (account) {
          finalCallbackUrl.searchParams.set('account', account);
        }

        window.open(finalCallbackUrl.toString(), '_self');
      }

      // Success - extract token from urlCallback and emit success
      const token = this.extractTokenFromUrl(data.urlCallback);
      this.showOtpModal = false;

      // Clean up state after successful validation
      this.otpValues = ['', '', '', '', '', ''];
      this.phoneNumber = '';
      this.phoneLastDigits = '';
      this.callbackUrlAfterInitialInteraction = '';
      this.errorMessage = '';
      this.successMessage = '';

      this.validationComplete.emit({
        success: true,
        token: token || data.urlCallback
      });

    } catch (error) {
      console.log('CATCH OTP ERROR', error);
      console.error('Error validating OTP:', error);
      this.errorModalMessage = error instanceof Error ? error.message : 'Error validating OTP code';
      this.showErrorModal = true;
    } finally {
      this.isValidatingOtp = false;
    }
  };

  private handleCancel = () => {
    this.showOtpModal = false;
    this.otpValues = ['', '', '', '', '', ''];
    this.phoneNumber = '';
    this.phoneLastDigits = '';
    this.callbackUrlAfterInitialInteraction = '';
    this.errorMessage = '';
    this.successMessage = '';
    this.isLoading = false;
    this.isValidatingOtp = false;
    this.isResendingCode = false;
    this.showErrorModal = false;
    this.errorModalMessage = '';
  };

  private handleResendCode = async () => {
    if (this.isResendingCode) return;

    this.isResendingCode = true;

    try {
      let data: OtpValidationResponse;

      if (this.useMockApi) {
        // Use mock service
        const delay = this.mockDelay || 2000;
        data = await MockService.mockGetValidationCode(this.phoneNumber, this.callbackUrl, delay);
        console.log('Mock Resend API Response:', data);
      } else {
        // Use real API
        const config = getEnvironmentConfig(this.environment);
        const response = await fetch(`${config.baseUrl}/api/auth/GetValidationCodeCallBack`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            urlCallback: this.callbackUrl,
            subscriber: this.phoneNumber
          })
        });

        if (!response.ok) {
          console.log('RESEND RESPONSE NOT OK', response);
          const errorText = await response.text();
          throw new Error(`Error ${response.status}: ${errorText || 'Failed to resend validation code'}`);
        }

        data = await response.json();

        // Check if the API returned an error
        if (data.hasError) {
          console.log('RESEND DATA HAS ERROR', data);
          throw new Error(data.errorDisplay || data.errorDesc || 'Error resending validation code');
        }

        console.log('Real Resend API Response:', data);
      }

      // Clear OTP inputs on successful resend
      this.otpValues = ['', '', '', '', '', ''];
      this.otpInputRefs.forEach(ref => {
        if (ref) ref.value = '';
      });

      // Focus first OTP input
      if (this.otpInputRefs[0]) {
        this.otpInputRefs[0].focus();
      }

    } catch (error) {
      console.log('CATCH OTP ERROR', error);
      console.error('Error resending code:', error);
      this.validationError.emit({
        error: error instanceof Error ? error.message : 'Error resending validation code'
      });
    } finally {
      this.isResendingCode = false;
    }
  };

  render() {
    return (
      <div class="validation-container">
        <div class="validation-card">
          <h2 class="validation-title">Validación de usuario</h2>
          <div class="divider" />
          <p class="validation-text">
            Para hacer tu solicitud debes de confirmar el número de teléfono relacionado al usuario Mi Claro.
          </p>

          <div class="form-container">
            <div class="form-group">
              <label class="input-label">* Ingresa tu número de teléfono:</label>
              <input
                type="text"
                class="phone-input"
                placeholder="Número móvil"
                value={this.phoneNumber}
                onInput={this.handlePhoneInput}
                disabled={this.isLoading}
                minLength={7}
                maxLength={10}
              />
              {this.errorMessage && (
                <div class="error-message">{this.errorMessage}</div>
              )}
              {this.successMessage && (
                <div class="success-message">{this.successMessage}</div>
              )}
            </div>

            <button
              class="primary-button"
              onClick={this.handleValidatePhone}
              disabled={!this.phoneNumber || this.phoneNumber.length < 8 || this.isLoading}
            >
              {this.isLoading ? (
                <div class="spinner"></div>
              ) : (
                'Validar'
              )}
            </button>
          </div>
        </div>

        {this.showOtpModal && (
          <div class="modal-overlay" onClick={this.handleCancel}>
            <div class="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2 class="modal-title">Identificación de cliente</h2>
              <p class="modal-text">
                Introduce el código de seis dígitos que hemos enviado a tu número de teléfono que termina en ···
                ··· {this.phoneLastDigits} vía SMS.
              </p>

              <div class="divider"></div>

              <h3 class="modal-subtitle">Código de validación</h3>

              <div class="otp-container">
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <input
                    key={index}
                    ref={el => el && (this.otpInputRefs[index] = el)}
                    type="text"
                    class="otp-input"
                    maxLength={1}
                    value={this.otpValues[index]}
                    onInput={(e) => this.handleOtpInput(index, e)}
                    onKeyDown={(e) => this.handleOtpKeyDown(index, e)}
                    onPaste={index === 0 ? this.handleOtpPaste : undefined}
                    disabled={this.isValidatingOtp}
                  />
                ))}
              </div>

              <div class="resend-section">
                <p class="resend-text">¿No has recibido el código de seguridad?</p>
                <button
                  class="resend-button"
                  onClick={this.handleResendCode}
                  disabled={this.isResendingCode}
                >
                  {this.isResendingCode ? 'Reenviando...' : 'Reenviar código'}
                </button>
              </div>

              <div class="modal-actions">
                <button
                  class="primary-button-modal"
                  onClick={this.handleContinue}
                  disabled={this.otpValues.join('').length !== 6 || this.isValidatingOtp}
                >
                  {this.isValidatingOtp ? (
                    <div class="spinner"></div>
                  ) : (
                    'Continuar'
                  )}
                </button>
                <button
                  class="secondary-button"
                  onClick={this.handleCancel}
                  disabled={this.isValidatingOtp}
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        {this.showErrorModal && (
          <div class="modal-overlay" onClick={this.handleCloseErrorModal}>
            <div class="modal-content error-modal-content" onClick={(e) => e.stopPropagation()}>
              <h2 class="modal-title">Error</h2>
              <p class="modal-text">
                {this.errorModalMessage}
              </p>

              <div class="modal-actions">
                <button
                  class="primary-button"
                  onClick={this.handleCloseErrorModal}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}
