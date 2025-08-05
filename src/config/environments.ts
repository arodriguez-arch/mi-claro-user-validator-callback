export interface EnvironmentConfig {
  baseUrl: string;
}

export const ENVIRONMENT_CONFIGS: Record<string, EnvironmentConfig> = {
  production: {
    baseUrl: 'https://miclaro.claropr.com'
  },
  uat: {
    baseUrl: 'https://uat-miclaro.claropr.com'
  },
  dss: {
    baseUrl: 'https://dssmiclaro.claropr.com'
  },
  dev: {
    baseUrl: 'https://dev-miclaro.claropr.com'
  }
};

export const getEnvironmentConfig = (environment: string): EnvironmentConfig => {
  return ENVIRONMENT_CONFIGS[environment] || ENVIRONMENT_CONFIGS.production;
};
