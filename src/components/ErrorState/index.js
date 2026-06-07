import React from "react";
import { View, Pressable } from "react-native";
import CustomText from "../CustomText";
import styles from "./styles";

export default function ErrorState({ message, onRetry }) {
  return (
    <View style={styles.container}>
      <CustomText style={styles.title}>Something went wrong</CustomText>
      <CustomText style={styles.message}>{message}</CustomText>
      <Pressable style={({ pressed }) => [styles.btn, pressed && styles.pressed]} onPress={onRetry}>
        <CustomText style={styles.btnText}>Retry</CustomText>
      </Pressable>
    </View>
  );
}
