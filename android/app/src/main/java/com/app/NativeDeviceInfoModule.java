package com.app;

import android.content.Intent;
import android.content.IntentFilter;
import android.os.BatteryManager;
import android.os.Build;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class NativeDeviceInfoModule extends ReactContextBaseJavaModule {
  NativeDeviceInfoModule(ReactApplicationContext context) {
    super(context);
  }

  @Override
  public String getName() {
    return "NativeDeviceInfo";
  }

  @ReactMethod
  public void getBatteryLevel(Promise promise) {
    try {
      IntentFilter filter = new IntentFilter(Intent.ACTION_BATTERY_CHANGED);
      Intent batteryStatus = getReactApplicationContext().registerReceiver(null, filter);
      if (batteryStatus == null) {
        promise.resolve(-1);
        return;
      }
      int level = batteryStatus.getIntExtra(BatteryManager.EXTRA_LEVEL, -1);
      int scale = batteryStatus.getIntExtra(BatteryManager.EXTRA_SCALE, -1);
      if (level == -1 || scale == -1 || scale == 0) {
        promise.resolve(-1);
        return;
      }
      int batteryPercentage = (int) (((float) level / (float) scale) * 100);
      promise.resolve(batteryPercentage);
    } catch (Exception e) {
      promise.reject("BATTERY_ERROR", e.getMessage());
    }
  }

  @ReactMethod
  public void getDeviceModel(Promise promise) {
    try {
      promise.resolve(Build.MODEL);
    } catch (Exception e) {
      promise.reject("MODEL_ERROR", e.getMessage());
    }
  }

  @ReactMethod
  public void getPlatformName(Promise promise) {
    promise.resolve("Android");
  }
}

