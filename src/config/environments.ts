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
  uat3: {
    baseUrl: 'https://uat-miclaro3.claropr.com'
  },
  dss: {
    baseUrl: 'https://dssmiclaro.claropr.com'
  },
  dev9: {
    baseUrl: 'https://dev-miclaro9.claropr.com'
  },
  dev: {
    // baseUrl: 'http://localhost:49754'
    // baseUrl: 'https://localhost:49753'
    baseUrl: 'https://dev-miclaro.claropr.com'
  }
};

export const getEnvironmentConfig = (environment: string): EnvironmentConfig => {
  return ENVIRONMENT_CONFIGS[environment] || ENVIRONMENT_CONFIGS.production;
};
