# x-react-app

Cross-platform [React](https://react.dev/) monorepo template for web and mobile with shared UI.

Built with:

- [Turborepo](https://turbo.build/) and npm workspaces
- [React 19](https://react.dev/) and [React Native 0.85](https://reactnative.dev/)
- [Tamagui](https://tamagui.dev/) for cross-platform styling and components

## Repository structure

```
x-react-app/
├── apps/
│   ├── web/          # Next.js web app
│   └── mobile/       # Expo mobile app
├── packages/
│   └── ui/           # Shared Tamagui UI (@x-react-app/ui)
├── turbo.json
└── package.json
```

| Path                         | Name              | Purpose                         |
| ---------------------------- | ----------------- | ------------------------------- |
| [`apps/web`](apps/web)       | `web`             | Next.js web app                 |
| [`apps/mobile`](apps/mobile) | `mobile`          | Expo Router app for iOS/Android |
| [`packages/ui`](packages/ui) | `@x-react-app/ui` | Shared Tamagui components       |

Both apps import from `@x-react-app/ui` and share a single Tamagui config at [`packages/ui/tamagui.config.ts`](packages/ui/tamagui.config.ts).

For platform-specific details, see:

- [`apps/web/README.md`](apps/web/README.md)
- [`apps/mobile/README.md`](apps/mobile/README.md)

## Prerequisites

- **Node.js** `>=26.2.0`
- **npm** `>=11.13.0`
- **Mobile (optional):** Xcode (iOS simulator), Android Studio (emulator), or Expo Go / a dev client for device testing

## Install and setup

Clone the repo and install dependencies from the root. npm workspaces links all apps and packages automatically.

```bash
git clone <repo-url>
cd x-react-app
npm install
```

## Git Hooks

Husky pre-commit hooks are installed automatically via the root `prepare` script. [`.husky/pre-commit`](.husky/pre-commit) runs `lint-staged` before each commit.

## Development

Run commands from the repo root. Turborepo orchestrates tasks across workspaces.

### Root commands

| Command                | Description                                 |
| ---------------------- | ------------------------------------------- |
| `npm run dev`          | Start all apps in dev mode                  |
| `npm run build`        | Build all apps that define a `build` script |
| `npm run lint`         | Lint all packages                           |
| `npm run check-types`  | Typecheck all packages                      |
| `npm run format`       | Format files with Prettier                  |
| `npm run format:check` | Check formatting without writing            |
| `npm run lint:root`    | Run ESLint on the repo root config          |

### Filter to a single app or package

Use Turborepo's `--filter` flag to run a task in one workspace:

```bash
npm run dev -- --filter=web
npm run dev -- --filter=mobile
npm run build -- --filter=web
npm run lint -- --filter=@x-react-app/ui
```

### App-specific commands

Run these from the root with the `-w` workspace flag, or `cd` into the app directory.

| App    | Command                           | Notes                            |
| ------ | --------------------------------- | -------------------------------- |
| web    | `npm run dev -w web`              | Next.js at http://localhost:3000 |
| web    | `npm run start -w web`            | Production server (after build)  |
| mobile | `npm run dev -w mobile`           | Expo dev server                  |
| mobile | `npm run ios -w mobile`           | Run on iOS                       |
| mobile | `npm run android -w mobile`       | Run on Android                   |
| mobile | `npm run web -w mobile`           | Expo web target                  |
| mobile | `npm run reset-project -w mobile` | Reset starter template           |

Build scripts run the Tamagui CLI before the platform bundler (`tamagui build --target web|native ...`).

## Shared UI package

[`@x-react-app/ui`](packages/ui) holds cross-platform screens and components used by both apps.

| Import path                      | Contents                                                              |
| -------------------------------- | --------------------------------------------------------------------- |
| `@x-react-app/ui`                | Components and screens (`Collapsible`, `HomeScreen`, `ExploreScreen`) |
| `@x-react-app/ui/tamagui.config` | Shared Tamagui theme and config                                       |
| `@x-react-app/ui/home-screen`    | Direct import of `HomeScreen`                                         |
| `@x-react-app/ui/explore-screen` | Direct import of `ExploreScreen`                                      |

Changes in `packages/ui` are linked into both apps via npm workspaces and hot-reload during development.
