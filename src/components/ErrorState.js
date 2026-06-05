import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function ErrorState({ message, onRetry }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Something went wrong</Text>
      <Text style={styles.message}>{message}</Text>
      <Button title="Retry" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, alignItems: "center" },
  title: { fontWeight: "700", marginBottom: 8 },
  message: { color: "#777", marginBottom: 12 },
});
