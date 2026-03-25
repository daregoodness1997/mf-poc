# Microfrontend Template — Module Federation

A production-ready monorepo template that composes **React**, **Vue 3**, and **Angular** micro-frontends via **Module Federation**.

```
┌──────────────────────────────────────────────────────┐
│              Shell  (React + Vite)  :3000             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐  │
│  │  auth    │ │dashboard │ │components│ │charts  │  │
│  │ React    │ │ Vue 3    │ │  React   │ │Angular │  │
│  │ :3001    │ │  :3002   │ │  :3003   │ │ :3004  │  │
│  └──────────┘ └──────────┘ └──────────┘ └────────┘  │
│                     ┌─────────────┐                   │
│                     │shared-utils │                   │
│                     │  TS+Vite    │                   │
│                     │   :3005     │                   │
│                     └─────────────┘                   │
└──────────────────────────────────────────────────────┘
```

## Apps

| App            | Framework          | Port | Exposes                                      |
|----------------|--------------------|------|----------------------------------------------|
| `shell`        | React + Vite       | 3000 | Host — consumes all remotes                  |
| `auth`         | React + Vite       | 3001 | `LoginPage`, `RegisterPage`, `AuthProvider`  |
| `dashboard`    | Vue 3 + Vite       | 3002 | `Dashboard`, `StatsCard`, `mount`            |
| `components`   | React + Vite       | 3003 | `Button`, `Card`, `Input`, `Modal`, `Badge`  |
| `charts`       | Angular + webpack  | 3004 | `LineChart`, `BarChart`, `PieChart`, `mount` |
| `shared-utils` | TypeScript + Vite  | 3005 | `api`, `formatters`, `validators`, `store`   |

## Getting started

### Prerequisites

- Node.js ≥ 18  
- npm ≥ 9

### 1 — Install dependencies

```bash
npm install
```

> `npm workspaces` installs all six apps in one shot.

### 2 — Build remotes + start (one command)

```bash
bash dev.sh
```

This script:
1. Builds shared-utils, auth, components, dashboard, charts
2. Starts each built remote via `vite preview` (or `webpack serve` for Angular)
3. Opens the React shell in dev mode on `http://localhost:3000`

### Manual start (per-app)

```bash
# Terminal 1 — shared utils
npm run build:utils && npm run preview:utils

# Terminal 2 — auth
npm run build:auth && npm run preview:auth

# Terminal 3 — components
npm run build:components && npm run preview:components  

# Terminal 4 — dashboard
npm run build:dashboard && npm run preview:dashboard

# Terminal 5 — charts (Angular, webpack dev server)
npm run dev:charts

# Terminal 6 — shell
npm run dev:shell
```

## Project structure

```
mf-template/
├── apps/
│   ├── shell/           # React host app
│   │   ├── src/
│   │   │   ├── context/    # AuthContext (syncs with auth remote via CustomEvent)
│   │   │   ├── router/     # AppRouter with lazy-loaded MFE routes
│   │   │   ├── components/ # Layout (Sidebar, Header), LoadingSpinner
│   │   │   └── pages/      # HomePage
│   │   └── vite.config.ts  # federation remotes config
│   │
│   ├── auth/            # React remote — login / register
│   │   └── src/
│   │       ├── pages/      # LoginPage, RegisterPage
│   │       ├── components/ # LoginForm, RegisterForm (react-hook-form)
│   │       ├── AuthProvider.tsx
│   │       └── authService.ts
│   │
│   ├── dashboard/       # Vue 3 remote
│   │   └── src/
│   │       ├── pages/      # Dashboard.vue (stats grid + activity feed)
│   │       └── components/ # StatsCard, ActivityFeed, QuickActions
│   │
│   ├── components/      # React component library remote
│   │   └── src/
│   │       ├── components/ # Button, Card, Input, Modal, Badge, Spinner
│   │       └── pages/      # ComponentsDemo
│   │
│   ├── charts/          # Angular remote (webpack + ModuleFederation)
│   │   ├── webpack.config.js
│   │   └── src/app/
│   │       ├── pages/      # ChartsPageComponent (standalone)
│   │       └── components/ # LineChart, BarChart, PieChart (Chart.js)
│   │
│   └── shared-utils/    # TypeScript utility remote
│       └── src/
│           ├── utils/      # api.ts, auth.ts, formatters.ts, validators.ts
│           └── store/      # authStore.ts (Zustand vanilla)
│
├── dev.sh               # One-shot dev startup script
├── package.json         # npm workspaces root
└── README.md
```

## Module Federation — how it works

### Vite remotes (auth / dashboard / components / shared-utils)

Each Vite remote is built with `@originjs/vite-plugin-federation` and served via `vite preview`.  
The built `remoteEntry.js` lands at `/assets/remoteEntry.js`.

```ts
// vite.config.ts (remote)
federation({
  name: 'auth',
  filename: 'remoteEntry.js',
  exposes: { './LoginPage': './src/pages/LoginPage' },
  shared: ['react', 'react-dom'],
})
```

### Angular remote (charts)

Uses webpack's built-in `ModuleFederationPlugin` via a custom `webpack.config.js`.  
The `remoteEntry.js` is served at the root: `http://localhost:3004/remoteEntry.js`.

### Shell host

```ts
// vite.config.ts (shell)
federation({
  name: 'shell',
  remotes: {
    auth:        'http://localhost:3001/assets/remoteEntry.js',
    dashboard:   'http://localhost:3002/assets/remoteEntry.js',
    components:  'http://localhost:3003/assets/remoteEntry.js',
    charts:      'http://localhost:3004/remoteEntry.js',
    sharedUtils: 'http://localhost:3005/assets/remoteEntry.js',
  },
  shared: ['react', 'react-dom', 'react-router-dom'],
})
```

Routes are lazy-loaded via `React.lazy(() => import('auth/LoginPage'))`.

## Cross-framework integration

### Vue in React shell

The `dashboard` remote exposes a `mount` helper:

```ts
// dashboard/src/mount.ts
export function mount(el: HTMLElement) { /* createApp(Dashboard).mount(el) */ }
export function unmount() { /* app.unmount() */ }
```

### Angular in React shell

The `charts` remote exposes the same contract:

```ts
// charts/src/mount.ts
export async function mount(el: HTMLElement) { /* bootstrap Angular into el */ }
export function unmount() { /* platform.destroy() */ }
```

## Auth flow

1. User visits `/login` → Auth remote `LoginPage` loads
2. On success, `authService` writes the token to `localStorage` and fires  
   `window.dispatchEvent(new CustomEvent('mf:login', { detail: user }))`
3. The shell's `AuthContext` listens for this event and updates React state
4. React Router redirects the user to `/dashboard`
5. On logout, `mf:authStateChange` is dispatched — any remote can listen

## Environment variables

Copy `.env.example` to `.env` inside `apps/shell/` to override remote URLs:

```
VITE_REMOTE_AUTH=http://staging.example.com/auth/remoteEntry.js
```

## License

MIT
