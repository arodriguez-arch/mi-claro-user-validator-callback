import { OtpValidationResponse, OtpCodeValidationResponse } from '../types';

export class MockService {

  static async mockGetValidationCode(subscriber: string, urlCallback: string, delay: number = 2000): Promise<OtpValidationResponse> {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate occasional errors (10% chance)
        if (Math.random() < 0.1) {
          resolve({
            url: "",
            response: "",
            hasError: true,
            errorDisplay: "El número de teléfono no está registrado en nuestro sistema",
            errorDesc: "Phone number not found",
            errorNum: 404,
            errorSubject: "Phone Validation Error",
            message: ""
          });
          return;
        }

        // Success response
        resolve({
          url: `https://uat-miclaro3.claropr.com/external-validation?callbackUrl=${encodeURIComponent(urlCallback)}&subscriber=${subscriber}`,
          response: "",
          hasError: false,
          errorDisplay: "Su código de seguridad fue enviado vía mensaje de texto",
          errorDesc: "",
          errorNum: 0,
          errorSubject: "",
          message: ""
        });
      }, delay);
    });
  }

  static async mockValidateOtpCode(subscriber: string, urlCallback: string, code: string, delay: number = 2000): Promise<OtpCodeValidationResponse> {
    console.log('MockService.mockValidateOtpCode called with:', { subscriber, urlCallback, code });
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate wrong code (if code is "000000")
        if (code === "000000") {
          resolve({
            urlCallback: "",
            hasError: true,
            errorDisplay: "El código ingresado es incorrecto. Por favor, inténtalo de nuevo.",
            errorDesc: "Invalid OTP code",
            errorNum: 400,
            errorSubject: "OTP Validation Error",
            message: ""
          });
          return;
        }

        // Simulate network/server errors (5% chance)
        if (Math.random() < 0.05) {
          resolve({
            urlCallback: "",
            hasError: true,
            errorDisplay: "Error interno del servidor. Por favor, inténtalo más tarde.",
            errorDesc: "Internal server error",
            errorNum: 500,
            errorSubject: "Server Error",
            message: ""
          });
          return;
        }

        // Success response with mock JWT token
        const mockToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlxdWVfbmFtZSI6Im1vY2tAbW9jay5jb20iLCJlbWFpbCI6Im1vY2tAbW9jay5jb20iLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9tb2JpbGVwaG9uZSI6IiIgKyBzdWJzY3JpYmVyICsgIiIsImF1dGhtZXRob2QiOiJSZWdpc3RlciIsIm5hbWVpZCI6IjEyMzQ1NjciLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9zaWQiOiIyMDQ3IiwiYWN0b3J0IjoiIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvYXV0aGVudGljYXRpb24iOiIiLCJuYmYiOjE2ODczNjExMDEsImV4cCI6MTY4NzM2MjkwMSwiaWF0IjoxNjg3MzYxMTAxLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjYwMzUiLCJhdWQiOiJodHRwOi8vbG9jYWxob3N0OjYwMzUifQ.mockSignature123";

        resolve({
          urlCallback: `${urlCallback}${urlCallback.includes('?') ? '&' : '?'}token=${mockToken}`,
          hasError: false,
          errorDisplay: "",
          errorDesc: "",
          errorNum: 0,
          errorSubject: "",
          message: ""
        });
      }, delay);
    });
  }
}
