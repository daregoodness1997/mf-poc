# Microfrontend Template — Module Federation

A production-ready monorepo template that composes **React**, **Vue 3**, and **Angular** micro-frontends via **Module Federation**.

```
┌───────────────────────────────────────────────────────────────────────┐
│                    Shell  (React + Vite)  :3000                        │
│                                                                        │
│  ┌─────────┐ ┌──────────┐ ┌───────────┐ ┌────────┐ ┌──────────────┐ │
│  │  auth   │ │dashboard │ │components │ │charts  │ │  sales       │ │
│  │ React   │ │  Vue 3   │ │  React    │ │Angular │ │  React       │ │
│  │  :3001  │ │  :3002   │ │  :3003    │ │ :3004  │ │  :3006       │ │
│  └─────────┘ └──────────┘ └───────────┘ └────────┘ └──────────────┘ │
│                                                                        │
│  ┌───────────────┐  ┌────────────────┐  ┌──────────────────────────┐ │
│  │ shared-utils  │  │ vue-components │  │    ng-components         │ │
│  │  TS + Vite    │  │   Vue 3+Vite   │  │  Angular + webpack       │ │
│  │    :3005      │  │    :3007       │  │      :3008               │ │
│  └───────────────┘  └────────────────┘  └──────────────────────────┘ │
└───────────────────────────────────────────────────────────────────────┘
```

## Apps

| App               | Framework          | Port | Exposes                                              |
|-------------------|--------------------|------|------------------------------------------------------|
| `shell`           | React + Vite       | 3000 | Host — consumes all remotes                          |
| `auth`            | React + Vite       | 3001 | `LoginPage`, `RegisterPage`, `AuthProvider`          |
| `dashboard`       | Vue 3 + Vite       | 3002 | `Dashboard`, `StatsCard`, `mount`, `unmount`         |
| `components`      | React + Vite       | 3003 | `Button`, `Card`, `Input`, `Modal`, `Badge`, `Spinner` |
| `charts`          | Angular + webpack  | 3004 | `LineChart`, `BarChart`, `PieChart`, `mount`         |
| `shared-utils`    | TypeScript + Vite  | 3005 | `api`, `formatters`, `validators`, `authStore`       |
| `sales`           | React + Vite       | 3006 | `SalesDashboard`, `SalesTable`                       |
| `vue-components`  | Vue 3 + Vite       | 3007 | `VButton`, `VCard`, `VInput`, `VModal`, `VBadge`, `VSpinner`, `mount` |
| `ng-components`   | Angular + webpack  | 3008 | `NgButton`, `NgCard`, `NgInput`, `NgBadge`, `NgSpinner`, `mount` |

## Getting started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### 1 — Install dependencies

```bash
npm install
```

> `npm workspaces` installs all nine apps in one shot.

### 2 — Build remotes + start everything (one command)

```bash
bash dev.sh
```

This script:
1. Builds all remotes in dependency order (shared-utils → auth → components → dashboard → charts → sales → vue-components → ng-components)
2. Starts each built Vite remote via `vite preview`
3. Starts both Angular remotes via `webpack serve`
4. Starts the React shell in Vite dev mode on `http://localhost:3000`

### Manual start (per-app)

```bash
# Terminal 1 — shared utils
npm run build:utils && npm run preview:utils

# Terminal 2 — auth remote
npm run build:auth && npm run preview:auth

# Terminal 3 — React component library
npm run build:components && npm run preview:components

# Terminal 4 — Vue dashboard
npm run build:dashboard && npm run preview:dashboard

# Terminal 5 — Angular charts (webpack dev server)
npm run dev:charts

# Terminal 6 — Sales remote
npm run build:sales && npm run preview:sales

# Terminal 7 — Vue component library
npm run build:vue-components && npm run preview:vue-components

# Terminal 8 — Angular component library (webpack dev server)
npm run dev:ng-components

# Terminal 9 — Shell host
npm run dev:shell
```

## Routes

| Path               | Remote loaded              | Notes                            |
|--------------------|----------------------------|----------------------------------|
| `/login`           | `auth/LoginPage`           | Public                           |
| `/register`        | `auth/RegisterPage`        | Public                           |
| `/`                | (local) `HomePage`         | Protected                        |
| `/dashboard`       | `dashboard/mount`          | Vue 3 via MountWrapper           |
| `/sales`           | `sales/SalesDashboard`     | React — lazy loaded              |
| `/components`      | `components/ComponentsDemo`| React — lazy loaded              |
| `/charts`          | `charts/mount`             | Angular via MountWrapper         |
| `/vue-components`  | `vueComponents/mount`      | Vue 3 via MountWrapper           |
| `/ng-components`   | `ngComponents/mount`       | Angular via MountWrapper         |

## Project structure

```
mf-template/
├── apps/
│   ├── shell/              # React host app
│   │   ├── src/
│   │   │   ├── context/        # AuthContext — syncs with auth remote via CustomEvent
│   │   │   ├── router/         # AppRouter — lazy routes + RequireAuth guard
│   │   │   ├── components/     # Layout (Sidebar, Header), MountWrapper, LoadingSpinner
│   │   │   └── pages/          # HomePage, DashboardPage, ChartsPage, VueComponentsPage, NgComponentsPage
│   │   └── vite.config.ts      # federation remotes config
│   │
│   ├── auth/               # React remote — login / register
│   │   └── src/
│   │       ├── pages/          # LoginPage, RegisterPage
│   │       ├── components/     # LoginForm, RegisterForm — use shared Button + Input
│   │       ├── AuthProvider.tsx
│   │       └── authService.ts
│   │
│   ├── dashboard/          # Vue 3 remote
│   │   └── src/
│   │       ├── pages/          # Dashboard.vue — stats grid + activity feed
│   │       ├── components/     # StatsCard, ActivityFeed, QuickActions
│   │       └── mount.ts        # mount(el) / unmount() for React shell
│   │
│   ├── components/         # React component library remote
│   │   └── src/
│   │       ├── components/     # Button, Card, Input, Modal, Badge, Spinner
│   │       └── pages/          # ComponentsDemo
│   │
│   ├── charts/             # Angular 17 remote (webpack + ModuleFederation)
│   │   ├── webpack.config.js
│   │   └── src/
│   │       ├── mount.ts        # async mount(el) bootstraps Angular into DOM element
│   │       └── app/
│   │           ├── pages/      # ChartsPageComponent (standalone)
│   │           └── components/ # LineChart, BarChart, PieChart (Chart.js)
│   │
│   ├── shared-utils/       # TypeScript utility remote
│   │   └── src/
│   │       ├── utils/          # api.ts, auth.ts, formatters.ts, validators.ts
│   │       └── store/          # authStore.ts (Zustand vanilla — framework-agnostic)
│   │
│   ├── sales/              # React remote — orders dashboard
│   │   └── src/
│   │       ├── pages/          # SalesDashboard, SalesTable — consume all 6 shared components
│   │       └── data/           # mockData.ts
│   │
│   ├── vue-components/     # Vue 3 component library remote
│   │   └── src/
│   │       ├── components/     # VButton, VCard, VInput, VModal, VBadge, VSpinner
│   │       ├── pages/          # VueComponentsDemo.vue
│   │       └── mount.ts        # mount(el) returns cleanup fn for React shell
│   │
│   └── ng-components/      # Angular 17 component library remote (webpack)
│       ├── webpack.config.js
│       └── src/
│           ├── mount.ts        # async mount(el) bootstraps NgComponentsDemo
│           └── app/
│               ├── pages/      # NgComponentsDemoComponent (standalone)
│               └── components/ # NgButton, NgCard, NgInput, NgBadge, NgSpinner
│
├── dev.sh               # One-shot dev startup script
├── package.json         # npm workspaces root
└── README.md
```

## Module Federation — how it works

### Vite remotes (auth / dashboard / components / shared-utils / sales / vue-components)

Each Vite remote is built with `@originjs/vite-plugin-federation` and served via `vite preview`.  
The built `remoteEntry.js` lands at `/assets/remoteEntry.js`.

```ts
// vite.config.ts (remote)
federation({
  name: 'dashboard',
  filename: 'remoteEntry.js',
  exposes: {
    './Dashboard': './src/pages/Dashboard.vue',
    './mount':     './src/mount',
  },
  shared: ['vue', 'pinia'],
})
```

### Angular remotes (charts / ng-components)

Use webpack's built-in `ModuleFederationPlugin` via a custom `webpack.config.js`.  
The `remoteEntry.js` is served at the root: e.g. `http://localhost:3004/remoteEntry.js`.

Webpack remotes produce a `var`-format bundle that registers on `window[remoteName]`.

### Shell host — mixing Vite and webpack remotes

Webpack remotes **must** be declared with `format: 'var'` in the shell's Vite config.  
Without this, the Vite runtime tries `import(url)` which returns `{}` for a `var`-format
bundle, causing `TypeError: lib.init is not a function`.

```ts
// shell/vite.config.ts
federation({
  name: 'shell',
  remotes: {
    // Vite remotes — simple string URL is fine
    auth:      'http://localhost:3001/assets/remoteEntry.js',
    dashboard: 'http://localhost:3002/assets/remoteEntry.js',

    // Webpack (Angular) remotes — must declare format + from
    charts: {
      external:     'http://localhost:3004/remoteEntry.js',
      from:         'webpack',
      format:       'var',
      externalType: 'url',
    },
    ngComponents: {
      external:     'http://localhost:3008/remoteEntry.js',
      from:         'webpack',
      format:       'var',
      externalType: 'url',
    },
  },
  shared: ['react', 'react-dom', 'react-router-dom'],
})
```

### Deferred bootstrap

Every remote's `src/main.ts(x)` contains only `import('./bootstrap')`.  
This lets Module Federation initialise shared singleton libraries (React, Vue, etc.)
before any component code runs, preventing duplicate-instance errors.

## Cross-framework integration

### MountWrapper pattern

Vue and Angular remotes **cannot** be used with `React.lazy()` because they don't export
React components. Instead, each exposes `mount(el)` / `unmount()` helpers, and the shell
uses a generic `MountWrapper` React component:

```tsx
// shell/src/components/MountWrapper.tsx
export default function MountWrapper({ loadMount }) {
  const containerRef = useRef(null);
  useEffect(() => {
    loadMount().then(rawMod => {
      // vite-plugin-federation wraps named exports as { default: module }
      // when needWrap=true — unwrap to get mount/unmount
      const mod = rawMod?.__esModule && rawMod?.default ? rawMod.default : rawMod;
      const cleanup = mod.mount(containerRef.current);
      return cleanup; // called on unmount
    });
  }, []);
  return <div ref={containerRef} />;
}
```

Each wrapper page passes a stable `loadMount` reference:

```tsx
// shell/src/pages/DashboardPage.tsx
const loadMount = () =>
  import('dashboard/mount').then(rawMod => {
    const m = rawMod?.__esModule && rawMod?.default ? rawMod.default : rawMod;
    return { mount: (el) => { m.mount(el); return m.unmount; } };
  });

export default function DashboardPage() {
  return <MountWrapper loadMount={loadMount} />;
}
```

### Shared React components across remotes

The `components` remote exposes individual components. Any React remote can consume them:

```tsx
// auth/src/components/LoginForm.tsx
import { Button } from 'components/Button';
import { Input }  from 'components/Input';
```

```tsx
// sales/src/pages/SalesDashboard.tsx
import { Button }  from 'components/Button';
import { Card }    from 'components/Card';
import { Modal }   from 'components/Modal';
// ... all 6 shared components
```

## Auth flow

1. User visits `/login` → Auth remote `LoginPage` loads
2. On success, `authService` writes the token to `localStorage` and fires  
   `window.dispatchEvent(new CustomEvent('mf:login', { detail: user }))`
3. The shell's `AuthContext` listens for this event and updates React state
4. React Router redirects the user to `/`
5. On logout, `mf:authStateChange` is dispatched — any remote can listen

## Shared state (cross-framework)

`shared-utils/src/store/authStore.ts` uses Zustand's vanilla store (no React binding),
making it consumable from Vue and Angular too. Changes are propagated via `CustomEvent`
so all loaded remotes stay in sync without a shared runtime dependency.

## Environment variables

Copy `.env.example` to `.env` inside `apps/shell/` to override remote URLs:

```env
VITE_REMOTE_AUTH=http://staging.example.com/auth/remoteEntry.js
VITE_REMOTE_DASHBOARD=http://staging.example.com/dashboard/remoteEntry.js
VITE_REMOTE_COMPONENTS=http://staging.example.com/components/remoteEntry.js
VITE_REMOTE_CHARTS=http://staging.example.com/charts/remoteEntry.js
VITE_REMOTE_SHARED_UTILS=http://staging.example.com/shared-utils/remoteEntry.js
VITE_REMOTE_SALES=http://staging.example.com/sales/remoteEntry.js
VITE_REMOTE_VUE_COMPONENTS=http://staging.example.com/vue-components/remoteEntry.js
VITE_REMOTE_NG_COMPONENTS=http://staging.example.com/ng-components/remoteEntry.js
```

## License

MIT
