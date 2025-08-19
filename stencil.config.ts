import { Config } from '@stencil/core';
import { angularOutputTarget } from '@stencil/angular-output-target';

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
    angularOutputTarget({
      componentCorePackage: 'dist/mi-claro-user-validator-callback',
      outputType: 'component',
      directivesProxyFile: './angular-workspace/projects/mi-claro-user-validator-callback/src/lib/stencil-generated/components.ts',
      directivesArrayFile: './angular-workspace/projects/mi-claro-user-validator-callback/src/lib/stencil-generated/index.ts',
    }),
  ],
  testing: {
    browserHeadless: "shell",
  },
};
