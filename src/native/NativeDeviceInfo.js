import { NativeModules, Platform } from "react-native";

const LINKING_ERROR =
  `The native module 'NativeDeviceInfo' is not linked on ${Platform.OS}. ` +
  "Rebuild the app after adding the native module.";

export const NativeDeviceInfo = NativeModules.NativeDeviceInfo
  ? NativeModules.NativeDeviceInfo
  : new Proxy(
      {},
      {
        get() {
          throw new Error(LINKING_ERROR);
        },
      },
    );
