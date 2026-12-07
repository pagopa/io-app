# Design-system context

`IODSProvider` is the single provider for design-system state: theme, typeface,
experimental features, Switch Access, and toast actions. Mount it once around
the application:

```jsx
import { IODSProvider } from "@io-app/design-system";

const App = () => <IODSProvider theme="light">{/* …App code… */}</IODSProvider>;
```

Read values through `useIODSContext` or focused hooks such as `useIOColors`,
`useIONewTypeface`, `useSwitchAccessEnabled`, and `useIOToast`.
`IOThemeContextProvider` remains available for scoped theme overrides and uses
the same `IODSContext`.
