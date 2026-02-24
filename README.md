# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```


# Error
## Error 1:
```
Module "buffer" has been externalized for browser compatibility. Cannot access "buffer.Buffer" in client code. See https://vite.dev/guide/troubleshooting.html#module-externalized-for-browser-compatibility for more details.
```

This error occurs because Vite does not automatically polyfill Node.js built-in modules like buffer for the browser. When a dependency (like certain JSON Forms utilities or their sub-dependencies) tries to use Buffer, Vite "externalizes" it, leading to a crash in the client.
To fix this, you need to manually add Node.js polyfills to your Vite configuration. 

The Recommended Fix
The most reliable solution is to use the vite-plugin-node-polyfills plugin.
Install the plugin:
```bash
npm install --save-dev vite-plugin-node-polyfills
```

Update your vite.config.ts (or .js):
```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

export default defineConfig({
  plugins: [
    react(),
    nodePolyfills({
      // Whether to polyfill specific globals
      globals: {
        Buffer: true, // can also be 'build', 'dev', or false
        global: true,
        process: true,
      },
    }),
  ],
});
```

Why this happens with JSON Forms/MUI
Some underlying schema validation libraries (like ajv or json-schema-ref-parser) may occasionally reference Node-specific APIs when resolving remote schemas or handling certain data formats. Because Material UI and JSON Forms are purely frontend-focused, they typically don't include these polyfills themselves. 
GitHub
GitHub
 +3
Note: If you are using a very old version of JSON Forms, ensure you have updated to the latest version to minimize unnecessary Node.js dependencies. 
JSON Forms community
JSON Forms community
Are you seeing this error during development (vite dev) or only after running a production build?


## Error 2:
```text
Warning: Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://reactjs.org/link/invalid-hook-call for tips about how to debug and fix this problem. Error Component Stack
    at RouterProvider (react-router-dom.js:5114:5)
    at AppRouter (AppRouter.js:6:31)
    at App (<anonymous>)
    at AppConfigProvider (AppConfigProvider.js:6:30)
```

This error typically happens when multiple versions of React are being bundled simultaneously, which is common when using complex UI libraries like JSON Forms alongside Material UI and React Router.
Immediate Fix: Deduplicate React in Vite
Vite sometimes resolves different paths for react requested by different dependencies (e.g., one from your root and one from inside a JSON Forms package). You can force Vite to use a single copy by updating your vite.config.ts:
```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // This forces Vite to use the same copy of React for every dependency
    dedupe: ['react', 'react-dom', 'react-router-dom', '@mui/material'],
  },
});
```

Check for Version Mismatch
The error also triggers if your react and react-dom versions are out of sync. Verify your versions by running:
```bash
npm ls react react-dom
```

If you see multiple versions (e.g., 18.2.0 and 18.3.1), align them in your package.json and run a clean install: 
```bash
rm -rf node_modules package-lock.json && npm install
```

Common Architectural Pitfall: Nested Routers
Your error stack mentions RouterProvider. This error often occurs if you inadvertently nest a BrowserRouter inside a RouterProvider, or call a hook like useNavigate() outside the router context. 
Ensure only one Router exists at the top level of your App (Source: React Router Documentation).
Verify the AppConfigProvider: If this is a custom wrapper for JSON Forms configuration, ensure it is not defined as a Class Component. Hooks only work in Function Components. 
React
React
 +2
Check for Conditional Hooks 
In your AppRouter.js or AppConfigProvider.js, ensure you are not calling hooks inside if statements or loops. Hooks must always be called at the top level of your function component before any early returns. 
React – A JavaScript library for building user interfaces
React – A JavaScript library for building user interfaces
 +1
How do you want to proceed? We can check your package.json for version conflicts or look at the code for AppRouter.js to spot hook placement errors.



## Error 3
```text
i use i18n changeLanguage, and I pass zh-tw
but I found that the app will trigger twice, the first is zh-tw and the second is zh
```

This happens because i18next uses a feature called Language Fallback. By default, if you request a specific regional dialect (like zh-TW), i18next first tries to load the specific language (zh-TW), and then automatically "falls back" to the base language (zh) to ensure no keys are missing.
In a Vite/React environment, this often results in two separate network requests to your API.

### The Root Causes
Fallback Logic: i18next looks for translations in this order: zh-TW → zh → en (or your defined fallbackLng).
load strategy: The default setting is all, which triggers requests for both the specific and the base language.
Vite Strict Mode: If you are in development, React Strict Mode might be double-mounting your components, making the effect of these calls look even more frequent.


### How to Fix It
#### 1. Change the "Load Strategy" (Recommended)
If your API only provides the full language file and doesn't separate "base" from "dialect," tell i18next to only load the specific language requested.
Update your i18n.init configuration:
```javascript
i18n.init({
  // ... your other config
  load: 'currentOnly', // This prevents the second request to 'zh'
  fallbackLng: 'en',
});
```

#### 2. Define Language Specifics
If you want to map zh-TW specifically and avoid the fallback to zh, you can use supportedLngs and nonExplicitSupportedLngs:
```javascript
i18n.init({
  supportedLngs: ['en', 'zh-TW', 'zh-CN'],
  nonExplicitSupportedLngs: false, // Forces i18next to stick to the exact string
  load: 'currentOnly', 
});
```

#### Summary of load options:
- all (default): Loads zh-TW, zh, and en.
- currentOnly: Loads only zh-TW.
- languageOnly: Loads only zh (strips the region).

