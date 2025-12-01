# SelectionsStayInPlace

React Native (Expo) prototype that freezes volatile suggestion lists the moment the user touches the list. It prevents the classic “tap the thing you want right as it disappears” problem when search suggestions reflow.

## Features

- Mock suggestion feed that refreshes every ~1.5s to simulate live search providers.
- `useFreezeOnTouch` hook that captures the visible list during touch start, preventing new data from re-ordering items mid-selection.
- Visual banner and manual “Release list” button whenever the list is in a frozen state.
- Lightweight stateful `SearchScreen` and `SuggestionList` components for iOS and Android.

## Getting Started

```bash
pnpm install   # or npm install / yarn
pnpm start     # launches Expo CLI
```

Then scan the QR code with Expo Go or run `pnpm ios` / `pnpm android` from the same directory.

> **Note**: Dependencies are declared in `package.json` but not yet installed in this repo snapshot. Run the install step above to fetch them locally.

## Testing

```bash
pnpm test
```

This executes the Jest suite (configure via `jest-expo`) that exercises the freeze-on-touch hook logic.

## Manual Verification

1. Launch the app in Expo Go / simulator.
2. Type any query; observe suggestions updating.
3. Touch the suggestion list without lifting your finger—items should stop reordering and the “Holding list steady” banner appears.
4. While still touching, wait for the live feed to attempt updates; the UI should remain fixed.
5. Release your finger or tap “Release list” to resume live updates.
