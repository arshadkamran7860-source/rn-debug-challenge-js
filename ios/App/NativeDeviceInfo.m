#import "NativeDeviceInfo.h"
#import <UIKit/UIKit.h>

@implementation NativeDeviceInfo

RCT_EXPORT_MODULE();

+ (BOOL)requiresMainQueueSetup
{
  return YES;
}

RCT_EXPORT_METHOD(getBatteryLevel:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  UIDevice *device = [UIDevice currentDevice];
  BOOL monitoringWasEnabled = device.isBatteryMonitoringEnabled;
  if (!monitoringWasEnabled) {
    [device setBatteryMonitoringEnabled:YES];
  }
  
  float batteryLevel = device.batteryLevel;
  
  if (!monitoringWasEnabled) {
    [device setBatteryMonitoringEnabled:NO];
  }
  
  if (batteryLevel < 0.0) {
    // Simulator often returns -1.0
    resolve(@(-1));
  } else {
    resolve(@((int)(batteryLevel * 100)));
  }
}

RCT_EXPORT_METHOD(getDeviceModel:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  resolve([UIDevice currentDevice].model);
}

RCT_EXPORT_METHOD(getPlatformName:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  resolve(@"iOS");
}

@end
