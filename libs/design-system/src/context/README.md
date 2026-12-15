# Design-system context

`IoDsProvider` is the single provider for design-system state: theme, typeface,
experimental features, Switch Access, and toast actions. Mount it once around
the application:

```jsx
import { IoDsProvider } from "@io-app/design-system";

const App = () => <IoDsProvider theme="light">{/* …App code… */}</IoDsProvider>;
```

Read values through `useIODSContext` or focused hooks such as `useIOColors`,
`useIONewTypeface`, `useSwitchAccessEnabled`, and `useIOToast`.
`IOThemeContextProvider` remains available for scoped theme overrides and uses
the same `IODSContext`.
