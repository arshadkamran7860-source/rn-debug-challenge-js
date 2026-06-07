# React Native Customer Directory Application - Complete Fix & Re-architecture Summary

This repository contains the completely resolved and optimized Customer Directory React Native application. All bugs, missing native support, folder structures, service layers, and styling components have been redesigned to match standard production-level structures (inspired by the Rydoo Driver application structure).

---

## 🛠️ Project Setup & Installation

### Prerequisite Checklist
- Node.js >= 22.11.0
- React Native CLI Environment Setup (Android Studio & Xcode configured)

### Install Dependencies
```bash
npm install
```

### Run on Android
```bash
# Start Metro bundler (if not already running)
npx react-native start

# Build & install on connected device/emulator
npx react-native run-android
```

### Run on iOS
```bash
# Install CocoaPods
cd ios && pod install && cd ..

# Start Metro bundler
npx react-native start

# Build & run on iOS Simulator
npx react-native run-ios
```

---

## 🔍 What Was Missing & How We Fixed It (Detailed)

Below is the complete list of all missing features, critical bugs, and their corresponding solutions:

### 1. 👥 Customer List & Infinite Request Loop
* **What Was Missing/Broken**: The `useEffect` inside `useCustomers.js` had the `customers` state array in its dependency array. Whenever the API returned data, it updated `customers`, triggering `useEffect` again, resulting in an **infinite loop of API requests** that flooded the network.
* **How We Fixed It**: Removed `customers` from the dependency array. The hook now only executes queries when the search text changes or when pagination is cleanly triggered.

### 2. 🔍 Search Debouncing
* **What Was Missing/Broken**: The search input did not have debouncing. Every single character typed triggered an immediate API request, wasting network resources and causing laggy UI updates.
* **How We Fixed It**: Routed search parameters through a custom `useDebounce` hook with a 500ms delay. Now, requests only trigger once the user stops typing. Clearing the search input restores the original customer list.
* **Reusable Search Component**: Created a standalone `<SearchInput>` component (folder-per-component pattern) inside `src/components/SearchInput` to isolate text input layout and clear actions.

### 3. 📄 Pagination Optimization
* **What Was Missing/Broken**: The list scrolled endlessly without boundaries, requesting pages beyond the total dataset and returning duplicate items on fast scrolls.
* **How We Fixed It**: Added bounds-checking using the API's `data.total` response parameter to freeze requests once the dataset is exhausted. Added a loading indicator spinner at the bottom of the list during page fetch events.

### 4. ⭐ Favorites Screen & Persistence
* **What Was Missing/Broken**:
  1. **Key Mismatch**: The setter saved data to key `'favorites'` while the getter read from `'favorite_customer_ids'`. Hence, favorites disappeared upon app restarts.
  2. **State Mutation**: The context handler mended the array directly via `push()` and `splice()`. Since the reference pointer stayed unchanged, React failed to trigger re-renders.
  3. **100 User Limit**: The favorite screen fetched only the first 100 API users and filtered them. Favorited profiles past ID 100 were never visible.
* **How We Fixed It**:
  * Unified the storage keys under `'favorite_customers'`.
  * Replaced mutations with immutable array copies (`[...favorites]`, `filter`).
  * **Architectural Change**: Saved the full user profile objects in local storage instead of just IDs. This lets the Favorites screen load instantly, offline, without limits.

### ⏱️ 5. Recently Viewed Deduplication & Limits
* **What Was Missing/Broken**: Opening profiles appended them to a list with no size ceiling or duplication checks (leading to unbounded array growth).
* **How We Fixed It**: Deduplicated inputs by removing pre-existing records of the same customer, prepended the new view (displaying the latest at the top), and limited the storage array size to the **last 10 views**.

### 🔗 6. Deep Linking Parameter Resolution
* **What Was Missing/Broken**: Tapping deep links like `rnchallenge://customer/5` only sent a `userId`. Since the details screen directly accessed `route.params.user`, the app crashed due to undefined properties.
* **How We Fixed It**: Added a single user fetch helper `fetchUserById(id)` to the API layer. The details screen now checks if `user` is absent; if so, it shows a loader, fetches the profile dynamically, and displays it safely.

### 🔋 7. Native Device Info Module (Android & iOS)
* **What Was Missing/Broken**: Android's native calculation `level / scale * 100` performed integer division, resulting in `0` for any battery level lower than `100%`.
* **How We Fixed It**:
  * **Android Fix**: Cast values to floats: `(int) (((float) level / (float) scale) * 100)`.
  * **iOS Support**: Added missing iOS native code (`NativeDeviceInfo.h` and `NativeDeviceInfo.m`) to query battery, model name, and platform on iOS devices.

### 📐 8. Reusable Typography & Responsive Sizing
* **What Was Missing/Broken**: Inline styles and pixel sizes were hardcoded, resulting in misaligned text and static font sizing across varying device screens.
* **How We Fixed It**:
  * Built a custom scaling utility `src/utils/responsive.js` providing `scale`, `verticalScale`, and `moderateScale` functions based on the device width and height.
  * Created a reusable `<CustomText>` component that intercepts styles and automatically scales `fontSize`, `lineHeight`, and `letterSpacing` dynamically.
  * Replaced all React Native `<Text>` components with our custom responsive `<CustomText>` component.

### 🗺️ 9. Folder Restructuring & Bottom Tab Navigation
* **What Was Missing/Broken**: Flat file structures made the directories cluttered, and the screen navigation used simple action buttons instead of a native bottom tab bar.
* **How We Fixed It**:
  * **Structured Directories**: Grouped screens and components into dedicated directories using the clean `index.js` pattern (e.g., `src/screens/CustomerList/index.js`).
  * **Bottom Tab Bar**: Integrated `@react-navigation/bottom-tabs` for Directory, Favorites, Recent, and Device tabs.
  * **Safe Area Layout**: Adjusted style properties to remove fixed heights, allowing React Navigation to scale margins dynamically around Android system gesture bars and iOS home pills.
  * **External Stylesheets**: Moved all stylesheet declarations into sibling `styles.js` files inside each directory, keeping layout logic separated from presentation.

---

## 🔌 Rydoo-Style API Architecture (Axios)

To match the structure of the **Rydoo Driver** application, we installed `axios` and redesigned the API layer under `src/api` into a service-oriented structure:

1. **`baseUrl.js`**: Centralizes the `API_BASE_URL` exports.
2. **`apiSheet.js`**: A clean mapping of endpoints (`GET_USERS`, `SEARCH_USERS`, `GET_USER_BY_ID`).
3. **`api.js`**: Creates the Axios instance and registers request/response interceptors to log query details (HTTP Method, URL, Headers, Payload, and Response Status) to the console for easier debugging.
4. **`apiService.js`**: Standardizes HTTP methods (`getRequest`, `postRequest`, `putRequest`, etc.) wrapping Axios actions.
5. **`userApi.js`**: Interacts with the hooks layer and translates parameters using the generic `getRequest` wrapper.

---

## 🚀 Migration to TurboModules (New Architecture)

To migrate this custom native module to React Native's **TurboModules**:
1. **Define a TypeScript Spec**:
   Create a spec file (e.g., `SpecNativeDeviceInfo.ts`):
   ```typescript
   import type { TurboModule } from 'react-native';
   export interface Spec extends TurboModule {
     getBatteryLevel(): Promise<number>;
     getDeviceModel(): Promise<string>;
     getPlatformName(): Promise<string>;
   }
   export default TurboModuleRegistry.getEnforcing<Spec>('NativeDeviceInfo');
   ```
2. **Configure Codegen**:
   Add codegen configuration settings to `package.json` to generate interface wrappers.
3. **Implement the Interfaces**:
   - **Android**: Extend the generated Java spec class instead of `ReactContextBaseJavaModule` and override its methods.
   - **iOS**: Implement the Objective-C++ protocol spec generated by Codegen.

---

## ⚠️ Known Limitations
- The iOS Simulator does not mock physical battery levels and will report `-1`.
- The search functionality is bounded to the online DummyJSON database dataset.
