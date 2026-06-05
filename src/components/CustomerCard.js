import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CustomerCard({
  user,
  isFavorite,
  onPress,
  onToggleFavorite,
}) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: user.image }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>
          {user.firstName} {user.lastName}
        </Text>
        <Text style={styles.text}>{user.email}</Text>
        <Text style={styles.text}>{user.phone}</Text>
        <Text style={styles.company}>{user.company?.name}</Text>
      </View>
      <Pressable onPress={onToggleFavorite} style={styles.favoriteButton}>
        <Text style={styles.favorite}>{isFavorite ? "★" : "☆"}</Text>
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#eee" },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "700", color: "#222" },
  text: { fontSize: 13, color: "#555", marginTop: 2 },
  company: { fontSize: 13, color: "#111", marginTop: 4, fontWeight: "500" },
  favoriteButton: { paddingHorizontal: 8, justifyContent: "center" },
  favorite: { fontSize: 24 },
});
