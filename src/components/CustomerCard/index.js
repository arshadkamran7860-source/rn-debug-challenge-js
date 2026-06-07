import React from "react";
import { Image, Pressable, View } from "react-native";
import CustomText from "../CustomText";
import styles from "./styles";

const CustomerCard = React.memo(({
  user,
  isFavorite,
  onPress,
  onToggleFavorite,
}) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: user.image }} style={styles.avatar} />
      <View style={styles.info}>
        <View style={styles.headerRow}>
          <CustomText style={styles.name}>
            {user.firstName} {user.lastName}
          </CustomText>
          <CustomText style={styles.company}>{user.company?.name || "N/A"}</CustomText>
        </View>
        <CustomText style={styles.text} numberOfLines={1}>{user.email}</CustomText>
        <CustomText style={styles.text} numberOfLines={1}>{user.phone}</CustomText>
      </View>
      <Pressable onPress={onToggleFavorite} style={styles.favoriteButton} hitSlop={8}>
        <CustomText style={[styles.favorite, isFavorite && styles.favoriteActive]}>
          {isFavorite ? "★" : "☆"}
        </CustomText>
      </Pressable>
    </Pressable>
  );
});

export default CustomerCard;
