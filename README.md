# React Native Developer Debug Challenge

## About This Task

This is a 70% completed React Native Customer Directory application.

The project is intentionally incomplete and may contain bugs, missing features, performance issues, and weak architecture in some areas.

Your task is to review the existing codebase, fix issues, complete the missing functionality, improve the user experience, and make the app more production-ready.

This task is designed to evaluate real-world React Native development skills, debugging ability, code understanding, architecture decisions, and native module knowledge.

---

## App Scenario

The app is a Customer Directory app used by a sales/support team.

Users should be able to:

- View a customer list
- Search customers
- Open customer details
- Mark/unmark customers as favorites
- View favorite customers
- View recently opened customers
- View basic device information using a native module

---

## API

Use the DummyJSON Users API:

```txt
GET https://dummyjson.com/users?limit=20&skip=0
GET https://dummyjson.com/users?limit=20&skip=20
GET https://dummyjson.com/users/search?q=john&limit=20&skip=0
```

---

## Required Screens

The app should have the following screens:

1. Customer List Screen
2. Customer Detail Screen
3. Favorites Screen
4. Recently Viewed Screen
5. Device Info Screen

You may improve the navigation structure if needed.

For example, you may add:

- Bottom tab navigation
- Better screen grouping
- Header actions
- Improved empty states
- Improved error states
- Improved loading states
- Better reusable UI components

UI improvement is welcome, but the main focus should be code quality, functionality, debugging, and architecture.

---

## What You Need To Do

### 1. Customer List

The Customer List screen should support:

- Initial customer loading
- Pagination
- Pull-to-refresh
- Search
- Loading state
- Error state
- Empty state
- Favorite/unfavorite action
- Smooth FlatList scrolling

Please make sure the list does not make unnecessary API calls and handles API failures properly.

---

### 2. Search

Search should work properly.

Expected behavior:

- Search customers by name
- Add debounce of around 400–500 ms
- Avoid API call on every key press
- Reset pagination when search text changes
- Clear search should restore the normal customer list
- Show proper loading, empty, and error states

---

### 3. Pagination

Pagination should be production-friendly.

Expected behavior:

- Load first 20 customers
- Load next 20 customers when user reaches the end
- Avoid duplicate data
- Avoid multiple API calls when scrolling fast
- Show bottom loader while loading more
- Stop pagination when no more records are available

---

### 4. Favorites

Users should be able to mark and unmark customers as favorites.

Expected behavior:

- Favorite/unfavorite from list screen
- Favorite/unfavorite from detail screen
- Favorites should persist after app restart
- Favorite status should stay synced across screens
- Favorites screen should show all favorite customers
- Show empty state when there are no favorites

---

### 5. Recently Viewed

When a customer detail page is opened, the customer should be added to Recently Viewed.

Expected behavior:

- Save recently opened customer profiles
- Avoid duplicate records
- Keep only the latest 10 records
- Persist recently viewed customers after app restart
- Show empty state if no customer has been viewed

---

### 6. Customer Detail

The Customer Detail screen should show:

- Profile image
- Full name
- Email
- Phone number
- Company
- Address
- Age
- Gender
- Favorite status

The screen should handle missing or undefined data safely.

---

### 7. Device Info Native Module

The app includes an Android native module skeleton.

You need to complete or fix the native module and expose the following methods:

```ts
getBatteryLevel(): Promise<number>
getDeviceModel(): Promise<string>
getPlatformName(): Promise<string>
```

Expected output example:

```txt
Battery: 82%
Device Model: Pixel 7
Platform: Android
```

Native module expectations:

- Proper Promise resolve/reject handling
- Null safety
- Correct battery percentage calculation
- Proper error handling on the React Native side
- Clear explanation of how the native module works

Bonus:

- Add iOS native module support
- Explain how this can be migrated to TurboModules

---

## Performance Expectations

Please review and improve performance wherever required.

Focus areas:

- FlatList optimization
- Avoid unnecessary rerenders
- Avoid inline heavy functions where possible
- Use stable `keyExtractor`
- Use memoization where useful
- Avoid unnecessary state updates
- Avoid memory leaks
- Handle fast user interactions properly

---

## Code Quality Expectations

You are expected to improve the code where needed.

Focus on:

- Clean folder structure
- Reusable components
- Clean API service layer
- Proper storage handling
- Proper error handling
- Readable code
- Simple and maintainable architecture
- Good naming conventions
- Avoid duplicate logic

For the TypeScript version:

- Use proper types/interfaces
- Avoid unnecessary `any`
- Type API responses
- Type navigation props where applicable
- Type native module methods

For the JavaScript version:

- Keep code clean and readable
- Use clear function/component names
- Avoid unnecessary complexity
- Add comments only where useful

---

## Improvements Are Allowed

You are allowed to improve the app beyond the minimum requirements.

Accepted improvements include:

- Bottom tab navigation
- Better UI design
- Better card layout
- Better loading skeletons
- Better empty states
- Better error retry flow
- Better folder structure
- Custom hooks
- Better API abstraction
- Better local storage structure
- Offline cache improvements
- SQLite/MMKV instead of AsyncStorage
- Biometric protection for Favorites
- Deep linking to Customer Detail
- Better native module implementation
- iOS native module support
- Unit tests or basic test setup

Any improvement is welcome, but please do not over-engineer unnecessarily.

---

## Deliverables

Submit the following:

1. GitHub repository link
2. Updated README file
3. List of bugs/issues you fixed
4. List of features completed
5. Explanation of architecture changes
6. Explanation of storage approach
7. Explanation of native module implementation
8. Known limitations, if any
9. Android run instructions
10. iOS run instructions, if iOS support is attempted

---

## README Should Include

Please update the README with:

- Project setup steps
- How to install dependencies
- How to run Android
- How to run iOS, if applicable
- Features completed
- Bugs/issues fixed
- Architecture explanation
- Storage explanation
- Native module explanation
- Known limitations

---

## Run Instructions

```bash
npm install
npx react-native start
npx react-native run-android
```

For iOS, if implemented:

```bash
npx pod-install
npx react-native start
npx react-native run-ios
```

---

## Build Template Note

This challenge includes the React Native source code, package configuration, and Android native module skeleton.

It does not include:

- `node_modules`
- Generated build outputs
- Committed Gradle wrapper JAR

If your local React Native CLI expects additional native template files, create a fresh React Native 0.85.3 app and copy this repository's `App`, `src/`, and Android native module files into it.

---

## Evaluation Criteria

Your submission will be reviewed based on:

- Debugging ability
- React Native knowledge
- Code quality
- Architecture
- State management
- API handling
- Pagination handling
- Search implementation
- Local persistence
- FlatList performance
- Error handling
- Native Android module understanding
- Ability to explain decisions clearly

UI design is appreciated, but the main evaluation is based on functionality, code quality, debugging, and production thinking.

---

## Live Interview Round

After submission, we may ask you to explain your code and make one live change.

Examples:

- Add deep linking for `rnchallenge://customer/5`
- Fix a pagination issue
- Add biometric protection before opening Favorites
- Replace AsyncStorage with SQLite/MMKV design
- Explain how to migrate the native module to TurboModule
- Optimize a screen for fewer rerenders

Please be ready to explain your decisions clearly.
