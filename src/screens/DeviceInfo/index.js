import React, { useEffect, useState } from 'react';
import { View, Pressable, ActivityIndicator } from 'react-native';
import { NativeDeviceInfo } from '../../native/NativeDeviceInfo';
import CustomText from '../../components/CustomText';
import styles from './styles';

export default function DeviceInfoScreen() {
  const [info, setInfo] = useState({ battery: null, model: null, platform: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    let battery = null;
    let model = null;
    let platform = null;
    let errors = [];

    try {
      battery = await NativeDeviceInfo.getBatteryLevel();
    } catch (err) {
      errors.push(`Battery: ${err.message || err}`);
    }

    try {
      model = await NativeDeviceInfo.getDeviceModel();
    } catch (err) {
      errors.push(`Model: ${err.message || err}`);
    }

    try {
      platform = await NativeDeviceInfo.getPlatformName();
    } catch (err) {
      errors.push(`Platform: ${err.message || err}`);
    }

    setInfo({ battery, model, platform });
    if (errors.length > 0) {
      setError(`Some native errors occurred:\n${errors.join('\n')}`);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <CustomText style={styles.title}>Device Information</CustomText>
        
        {loading ? (
          <ActivityIndicator size="large" color="#6366f1" style={styles.loader} />
        ) : (
          <View style={styles.infoContainer}>
            <View style={styles.row}>
              <CustomText style={styles.label}>🔋 Battery Level</CustomText>
              <CustomText style={styles.value}>
                {info.battery !== null && info.battery !== -1 ? `${info.battery}%` : 'N/A (or Simulator)'}
              </CustomText>
            </View>

            <View style={styles.row}>
              <CustomText style={styles.label}>📱 Device Model</CustomText>
              <CustomText style={styles.value}>{info.model ?? 'Unknown'}</CustomText>
            </View>

            <View style={styles.row}>
              <CustomText style={styles.label}>⚙️ Platform</CustomText>
              <CustomText style={styles.value}>{info.platform ?? 'Unknown'}</CustomText>
            </View>
          </View>
        )}

        {!!error && (
          <View style={styles.errorContainer}>
            <CustomText style={styles.error}>{error}</CustomText>
          </View>
        )}

        <Pressable
          style={({ pressed }) => [styles.reloadButton, pressed && styles.pressed]}
          onPress={load}
          disabled={loading}
        >
          <CustomText style={styles.reloadButtonText}>{loading ? 'Refreshing...' : 'Reload Info'}</CustomText>
        </Pressable>
      </View>
    </View>
  );
}
