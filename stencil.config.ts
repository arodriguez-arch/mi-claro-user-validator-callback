import { Config } from '@stencil/core';

export const config: Config = {
  namespace: 'mi-claro-user-validator-callback',
  globalStyle: 'src/global/app.css',
  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
      copy: [
        { src: '../assets', dest: 'assets' }
      ]
    },
    // Custom elements bundle - for tree-shaking
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
      copy: [
        { src: '../assets', dest: 'assets' }
      ]
    },
    {
      type: 'docs-readme',
    },
    {
      type: 'www',
      serviceWorker: null, // disable service workers,
      copy: [
        { src: '../assets', dest: 'assets' }
      ]
    },
  ],
  testing: {
    browserHeadless: "shell",
  },
};
