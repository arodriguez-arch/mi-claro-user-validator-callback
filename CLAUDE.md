# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Stencil web component library for Claro's user validator callback component. Stencil is a compiler that generates web components and builds high-performance web apps.

## Common Development Commands

```bash
# Install dependencies
npm install

# Start development server with hot-reload
npm start

# Build the component library for production
npm run build

# Run unit and end-to-end tests
npm test

# Run tests in watch mode
npm run test.watch

# Generate a new component
npm run generate
```

## Architecture

### Output Targets
The project is configured to generate multiple output formats (stencil.config.ts:5-22):
- **dist**: Standard distribution with ESM loader
- **dist-custom-elements**: Standalone custom elements with auto-define behavior
- **docs-readme**: Auto-generated component documentation
- **www**: Development server output (service workers disabled)

### Component Structure
Components are located in `src/components/` and follow this pattern:
- Each component has its own directory
- Components use TypeScript decorators (`@Component`, `@Prop`)
- Components use JSX for rendering with shadow DOM enabled
- Styling is component-scoped via separate CSS files

### Build Configuration
- TypeScript target: ES2022
- Module resolution: bundler
- JSX factory: Stencil's `h` function
- Testing uses headless browser in "shell" mode

## Key Files
- `stencil.config.ts`: Main Stencil configuration
- `src/index.ts`: Library entry point for exporting utilities (NOT components)
- `src/components.d.ts`: Auto-generated TypeScript definitions for components
- Components are consumed via the distribution outputs, not direct imports