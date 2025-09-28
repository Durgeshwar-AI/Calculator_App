# Calculator App (React Native)

A simple, clean calculator app built with React Native and TypeScript. This repository contains the mobile app source (Android and iOS) and a small Jest test suite.

## Contents

- `App.tsx` — main entry (TypeScript + React Native)
- `android/` — Android native project
- `ios/` — iOS native project and CocoaPods config
- `__tests__/` — unit tests (Jest)
- `package.json`, `tsconfig.json`, `jest.config.js` — project tooling

## Quick start (Windows / PowerShell)

Prerequisites:

- Node.js (16+ recommended)
- Yarn or npm
- Java JDK and Android Studio (for Android builds)
- Xcode + CocoaPods (for iOS; macOS only)

Install dependencies:

```powershell
# using npm
npm install

# or using Yarn
yarn install
```

Start Metro (JS bundler):

```powershell
npm start
# or
yarn start
```

Run on Android (Windows):

```powershell
npm run android
# or
yarn android
```

Run on iOS (macOS only):

```powershell
npm run ios
# or
yarn ios
```

Notes:

- If you are on Windows and want to run on a physical Android device, enable USB debugging on the device and accept the computer's RSA key.
- For iOS, install CocoaPods after cloning or when native dependencies change: `bundle exec pod install` or `npx pod-install`.

## Testing

Run the Jest tests:

```powershell
npm test
# or
yarn test
```

There is a basic test in `__tests__/App.test.tsx` to help you get started.

## Development tips

- Fast Refresh updates the app automatically when you save changes to JS/TS files.
- To clear Metro cache if you see strange bundling errors:

```powershell
npm start -- --reset-cache
# or
yarn start --reset-cache
```

- If Android build fails after native dependency changes, run a clean build from Android Studio or:

```powershell
cd android; .\gradlew.bat clean; cd ..
```

## Project structure

Top-level important files and folders:

- `App.tsx` — React Native app root (TypeScript)
- `android/` — Android native project (Gradle)
- `ios/` — iOS native project (CocoaPods)
- `__tests__/` — Jest tests
- `babel.config.js`, `tsconfig.json`, `jest.config.js` — tooling config

## Contributing

Contributions are welcome. If you want to add features or fix bugs:

1. Fork the repository
2. Create a branch (feature/x or fix/y)
3. Add or update tests for your changes
4. Submit a pull request with a clear description

If you want help deciding what to work on, open an issue describing your idea.

## Troubleshooting

- Metro already running on port: stop other packagers or restart with `--port`.
- Common commands to reset state:

```powershell
# Remove node_modules and reinstall
Remove-Item -Recurse -Force node_modules; npm install

# Clear Metro cache
npm start -- --reset-cache
```

If you hit platform-specific issues, consult the official React Native docs: https://reactnative.dev/docs/getting-started

## License

This project does not include a license file. Add a `LICENSE` if you want to make the terms explicit.

---

If you'd like, I can also:

- add example screenshots to this README,
- generate a small `CONTRIBUTING.md` or `LICENSE` file, or
- add a CI workflow to run tests on push.

Tell me which of those you'd like next.
