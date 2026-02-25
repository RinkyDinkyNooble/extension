# Desmos Dark Default

A Firefox extension that automatically enables the **Reverse Contrast** setting on the Desmos Graphing Calculator.

## Features
-   **Automatic Activation**: No need to manually toggle the setting every time you visit Desmos.
-   **API Integration**: Uses the official Desmos `Calc` API for seamless integration.
-   **Lightweight**: Minimal overhead, only runs on `desmos.com/calculator`.

## How it Works
The extension injects a small script into the Desmos page context. This script waits for the `window.Calc` object to initialize and then calls:

```javascript
Calc.updateSettings({
    invertedColors: true
});
```

## License
CC0 1.0 Universal