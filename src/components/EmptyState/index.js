import React from "react";
import { View } from "react-native";
import CustomText from "../CustomText";
import styles from "./styles";

export default function EmptyState({ message }) {
  return (
    <View style={styles.container}>
      <CustomText style={styles.text}>{message}</CustomText>
    </View>
  );
}
