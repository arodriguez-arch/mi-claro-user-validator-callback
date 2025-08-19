export interface ValidationOptions {
  environment: 'production' | 'uat' | 'dss' | 'dev' | 'uat3';
  useMockApi?: boolean;
  mockDelay?: number; // in milliseconds, default 2000
}

export interface OtpValidationResponse {
  url: string;
  response: string;
  hasError: boolean;
  errorDisplay: string;
  errorDesc: string;
  errorNum: number;
  errorSubject: string;
  message: string;
}

export interface OtpCodeValidationResponse {
  urlCallback: string;
  hasError: boolean;
  errorDisplay: string;
  errorDesc: string;
  errorNum: number;
  errorSubject: string;
  message: string;
}
