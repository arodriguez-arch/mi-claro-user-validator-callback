# mi-claro-user-validation-callback

This component provides a user validation flow for Mi Claro services, including phone number validation and OTP verification.

## Usage

```html
<mi-claro-user-validation-callback
  callback-url="https://api.example.com/validate"
  options='{"environment": "production"}'
></mi-claro-user-validation-callback>
```

<!-- Auto Generated Below -->


## Properties

| Property      | Attribute      | Description | Type                | Default     |
| ------------- | -------------- | ----------- | ------------------- | ----------- |
| `callbackUrl` | `callback-url` |             | `string`            | `undefined` |
| `options`     | `options`      |             | `ValidationOptions` | `undefined` |


## Events

| Event                | Description | Type                                                 |
| -------------------- | ----------- | ---------------------------------------------------- |
| `validationComplete` |             | `CustomEvent<{ success: boolean; token?: string; }>` |
| `validationError`    |             | `CustomEvent<{ error: string; }>`                    |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
