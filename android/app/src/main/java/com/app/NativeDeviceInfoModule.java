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
    IntentFilter filter = new IntentFilter(Intent.ACTION_BATTERY_CHANGED);
    Intent batteryStatus = getReactApplicationContext().registerReceiver(null, filter);
    int level = batteryStatus.getIntExtra(BatteryManager.EXTRA_LEVEL, -1);
    int scale = batteryStatus.getIntExtra(BatteryManager.EXTRA_SCALE, -1);
    int batteryPercentage = level / scale * 100;
    promise.resolve(batteryPercentage);
  }

  @ReactMethod
  public void getDeviceModel(Promise promise) {
    promise.resolve(Build.MODEL);
  }

  @ReactMethod
  public void getPlatformName(Promise promise) {
    promise.resolve("android");
  }
}
