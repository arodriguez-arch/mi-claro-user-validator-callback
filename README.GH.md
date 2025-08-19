# Mi Claro User Validator Callback - Developer Guide

This is the developer documentation for contributors working on the Mi Claro User Validator Callback web component.

[![Built with Stencil](https://img.shields.io/badge/-Built%20With%20Stencil-16161d.svg?logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDE5LjIuMSwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCA1MTIgNTEyIiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCA1MTIgNTEyOyIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI%2BCjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI%2BCgkuc3Qwe2ZpbGw6I0ZGRkZGRjt9Cjwvc3R5bGU%2BCjxwYXRoIGNsYXNzPSJzdDAiIGQ9Ik00MjQuNywzNzMuOWMwLDM3LjYtNTUuMSw2OC42LTkyLjcsNjguNkgxODAuNGMtMzcuOSwwLTkyLjctMzAuNy05Mi43LTY4LjZ2LTMuNmgzMzYuOVYzNzMuOXoiLz4KPHBhdGggY2xhc3M9InN0MCIgZD0iTTQyNC43LDI5Mi4xSDE4MC40Yy0zNy42LDAtOTIuNy0zMS05Mi43LTY4LjZ2LTMuNkgzMzJjMzcuNiwwLDkyLjcsMzEsOTIuNyw2OC42VjI5Mi4xeiIvPgo8cGF0aCBjbGFzcz0ic3QwIiBkPSJNNDI0LjcsMTQxLjdIODcuN3YtMy42YzAtMzcuNiw1NC44LTY4LjYsOTIuNy02OC42SDMzMmMzNy45LDAsOTIuNywzMC43LDkyLjcsNjguNlYxNDEuN3oiLz4KPC9zdmc%2BCg%3D%3D&colorA=16161d&style=flat-square)](https://stenciljs.com)

## Project Overview

This web component provides Mi Claro user validation functionality with phone number verification and OTP confirmation. Built with Stencil, it compiles to standard web components that work across all modern frameworks.

## Architecture

### Project Structure

```
intellisoft-mi-claro-user-validator-callback/
├── src/
│   ├── components/
│   │   └── mi-claro-user-validation-callback/
│   │       ├── mi-claro-user-validation-callback.tsx    # Main component
│   │       ├── mi-claro-user-validation-callback.css    # Component styles
│   │       ├── mi-claro-user-validation-callback.spec.ts # Unit tests
│   │       ├── mi-claro-user-validation-callback.e2e.ts  # E2E tests
│   │       └── readme.md                                # Auto-generated docs
│   ├── config/
│   │   └── environments.ts                             # Environment URLs
│   ├── services/
│   │   └── mockService.ts                              # Mock API service
│   ├── types/
│   │   └── index.ts                                    # TypeScript interfaces
│   ├── global/
│   │   └── app.css                                     # Global styles
│   ├── assets/                                         # Fonts and icons
│   ├── index.html                                      # Demo page
│   └── index.ts                                        # Library exports
├── stencil.config.ts                                   # Stencil configuration
├── tsconfig.json                                       # TypeScript config
├── CLAUDE.md                                           # AI assistant context
└── README.md                                           # User documentation
```

### Key Components

#### Main Component (`mi-claro-user-validation-callback.tsx`)
- **State Management**: Uses Stencil's `@State()` decorators for reactive updates
- **Props**: `callbackUrl` (required) and `options` (ValidationOptions)
- **Events**: Emits `validationComplete` and `validationError`
- **Shadow DOM**: Provides style encapsulation

#### Environment Configuration (`config/environments.ts`)
- Centralized environment URL management
- Support for production, UAT, DSS, and dev environments
- Helper function `getEnvironmentConfig()` for environment selection

#### Mock Service (`services/mockService.ts`)
- Realistic API simulation for development/testing
- Configurable delays and error scenarios
- Matches real API response structure

### API Integration

#### Phone Validation Endpoint
```
POST /api/auth/GetValidationCodCallback
Body: {
  "urlCallback": "string",
  "subscriber": "string"
}
```

#### OTP Validation Endpoint
```
POST /api/auth/validateCodeCallBack
Body: {
  "urlCallback": "string", 
  "Subscriber": "string",
  "code": "string"
}
```

## Development Setup

### Prerequisites
- Node.js 16+ and npm
- Git

### Installation

```bash
git clone <repository-url>
cd mi-claro-user-validator-callback
npm install
```

### Development Commands

```bash
# Start development server with hot reload
npm start

# Build for production
npm run build

# Run unit tests
npm test

# Run tests in watch mode
npm run test.watch

# Generate new component (if needed)
npm run generate
```

### Development Server

The development server runs on `http://localhost:3333` and includes:
- Live demo page with event logging
- Hot reload for development
- Mock API mode for testing without backend

## Testing

### Unit Tests (`*.spec.ts`)
- Component rendering tests
- Props validation
- State management verification
- Uses Jest + Stencil testing utilities

### E2E Tests (`*.e2e.ts`)
- Full user interaction testing
- Phone input validation
- OTP flow testing
- Uses Puppeteer + Stencil E2E utilities

### Testing Strategies

#### Mock API Testing
```typescript
// Enable mock mode for testing
const options = {
  environment: 'dev',
  useMockApi: true,
  mockDelay: 500  // Faster for tests
};
```

#### Error Scenario Testing
- Use phone number validation errors (~10% chance in mock)
- Test OTP code "000000" for validation errors
- Network error simulation (~5% chance in mock)

## Build Configuration

### Stencil Config (`stencil.config.ts`)
- **Output Targets**:
  - `dist`: Lazy loading distribution
  - `dist-custom-elements`: Tree-shakable imports
  - `docs-readme`: Auto-generated documentation
  - `www`: Development server output
- **Asset Copying**: Fonts and icons to all outputs
- **Testing**: Headless browser configuration

### TypeScript Config (`tsconfig.json`)
- Modern ES2022 target
- Stencil JSX configuration
- Strict type checking enabled

## Styling Architecture

### Design System Variables
```css
:host {
  /* Brand Colors */
  --color-primary: #DA291C;      /* Claro Red */
  --color-secondary: #0097A9;    /* Claro Teal */
  --color-text: #3C3C3C;         /* Dark Gray */
  
  /* Typography */
  --font-primary: 'AMX';         /* Claro Brand Font */
  --font-secondary: 'Roboto';    /* Body Font */
}
```

### Responsive Breakpoints
- Mobile-first approach
- Tablet: 601px+
- Desktop: 768px+

### Shadow DOM Styling
- Full style encapsulation
- No style leakage to/from parent
- CSS custom properties for theming

## API Integration Details

### Real API Mode
```typescript
const config = getEnvironmentConfig(this.options.environment);
const response = await fetch(`${config.baseUrl}/api/auth/GetValidationCodeCallback`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    urlCallback: this.callbackUrl,
    subscriber: this.phoneNumber
  })
});
```

### Mock API Mode
```typescript
if (this.options.useMockApi) {
  const delay = this.options.mockDelay || 2000;
  data = await MockService.mockGetValidationCode(
    this.phoneNumber, 
    this.callbackUrl, 
    delay
  );
}
```

### Error Handling Strategy
- Network errors: Show user-friendly messages
- API errors: Use `errorDisplay` field from response
- Validation errors: Show error modal
- Timeout handling: 120s default for requests

## Component Lifecycle

### State Flow
1. **Initial**: Phone input enabled, button disabled
2. **Loading**: Show spinner, disable inputs
3. **SMS Sent**: Success message, open OTP modal
4. **OTP Entry**: 6-digit input validation
5. **OTP Loading**: Validate code, show spinner
6. **Success**: Emit event, close modal
7. **Error**: Show error modal, stay in current state

### Event Emission
```typescript
// Success case
this.validationComplete.emit({ 
  success: true, 
  token: extractedToken 
});

// Error case  
this.validationError.emit({ 
  error: errorMessage 
});
```

## Contributing Guidelines

### Code Standards
- Follow existing TypeScript/JSX patterns
- Use Stencil decorators appropriately
- Maintain consistent naming conventions
- Add proper JSDoc comments for public methods

### CSS Guidelines
- Use CSS custom properties for theming
- Follow BEM-like naming for classes
- Maintain responsive design patterns
- Test across all target browsers

### Testing Requirements
- Write unit tests for new functionality
- Add E2E tests for user interactions
- Test both mock and real API modes
- Verify responsive behavior

### Git Workflow
1. Create feature branch from `main`
2. Make changes with descriptive commits
3. Add/update tests as needed
4. Update documentation if required
5. Submit pull request with description

## Deployment

### Build Process
```bash
npm run build
```
Generates:
- `dist/`: Lazy loading distribution
- `dist/custom-elements/`: Tree-shakable components
- `loader/`: Runtime loader for CDN usage
- Documentation updates

### Publishing to NPM
```bash
npm version patch|minor|major
npm publish
```

### Environment URLs
- **Production**: `https://miclaro.claropr.com`
- **UAT**: `https://uat-miclaro.claropr.com`
- **DSS**: `https://dssmiclaro.claropr.com`
- **Dev**: `https://dev-miclaro.claropr.com`

## Troubleshooting

### Common Issues

#### TypeScript Errors
- Check `components.d.ts` is being generated
- Verify interface exports in `types/index.ts`
- Ensure proper Stencil decorator usage

#### Styling Issues
- Verify shadow DOM encapsulation
- Check CSS custom property inheritance
- Test responsive breakpoints

#### API Integration
- Validate environment configuration
- Check network request headers
- Verify response parsing logic

### Debug Mode
Enable detailed logging:
```typescript
// Component includes console.log statements for API responses
// Check browser dev tools for detailed request/response logs
```

## Performance Considerations

### Bundle Size
- Tree-shakable with `dist-custom-elements`
- Lazy loading with `dist` output
- Asset optimization for fonts/icons

### Runtime Performance
- Shadow DOM for style isolation
- Minimal re-renders with Stencil's VDOM
- Efficient event handling patterns

### Network Optimization
- Configurable API timeouts
- Proper error retry strategies
- Mock mode for development

## Security Considerations

### Input Validation
- Phone number sanitization (numbers only)
- OTP code validation (6 digits only)
- XSS prevention in error messages

### API Security
- HTTPS-only endpoints
- Proper CORS handling
- Token extraction from URL parameters

### Data Handling
- No sensitive data stored in component state
- JWT tokens passed through events only
- Mock mode doesn't expose real credentials