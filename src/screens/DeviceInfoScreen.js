import React, { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { NativeDeviceInfo } from '../native/NativeDeviceInfo';

export default function DeviceInfoScreen() {
  const [info, setInfo] = useState({});
  const [error, setError] = useState('');

  const load = async () => {
    const battery = await NativeDeviceInfo.getBatteryLevel();
    const model = await NativeDeviceInfo.getDeviceModel();
    const platform = await NativeDeviceInfo.getPlatformName();
    setInfo({ battery, model, platform });
  };

  useEffect(() => {
    load().catch(err => setError(String(err)));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Device Information</Text>
      <Text style={styles.row}>Battery: {info.battery ?? '--'}%</Text>
      <Text style={styles.row}>Device Model: {info.model ?? '--'}</Text>
      <Text style={styles.row}>Platform: {info.platform ?? '--'}</Text>
      {!!error && <Text style={styles.error}>{error}</Text>}
      <Button title="Reload" onPress={load} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 20 },
  row: { fontSize: 16, marginBottom: 12 },
  error: { color: 'red', marginBottom: 16 },
});
