# LotdApp

A React Native mobile app for [lotd.fly.dev](https://lotd.fly.dev/) — wraps the web app in a native shell with Android back-navigation support and a loading indicator.

## Disclaimer

I have zero React Native experience. This is a simple experimental project, likely underperforming and buggy in places. The only reason it exists is that I didn't want to keep opening `lotd.fly.dev` in a browser — I just wanted it as an Android app I could launch directly.

If you want to refactor, optimize, or improve anything, contributions are very welcome and appreciated.

## Tech Stack

- **React Native** 0.82.1
- **React** 19.1.1
- **react-native-webview** ^13.16.0
- **react-native-safe-area-context** ^5.5.2
- TypeScript, ESLint, Prettier

## Prerequisites

- Node.js >= 20
- A working React Native environment — follow the [official setup guide](https://reactnative.dev/docs/set-up-your-environment) if you haven't already.

## Getting Started

### 1. Install dependencies

```sh
npm install
```

### 2. Start Metro

```sh
npm start
```

### 3. Run the app

**Android**

```sh
npm run android
```

**iOS** — install CocoaPods first (only needed on first clone or after updating native deps):

```sh
bundle install
bundle exec pod install
npm run ios
```

## Features

- Full-screen WebView rendering of `https://lotd.fly.dev/`
- Android hardware back button navigates back within the WebView
- Loading spinner shown while pages are loading
- External URLs are blocked — only `lotd.fly.dev` content is allowed

## Project Structure

```
LotdApp/
├── App.tsx          # Root component — WebView setup and back-navigation logic
├── android/         # Android native project
├── ios/             # iOS native project
└── __tests__/       # Jest tests
```

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm start`       | Start the Metro bundler  |
| `npm run android` | Build and run on Android |
| `npm run ios`     | Build and run on iOS     |
| `npm run lint`    | Run ESLint               |
| `npm test`        | Run Jest tests           |

## Troubleshooting

See the React Native [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page for common issues.
