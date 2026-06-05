import React, { useEffect } from "react";
import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { saveRecentlyViewed } from "../storage/recentlyViewedStorage";
import { useFavorites } from "../context/FavoritesContext";

export default function CustomerDetailScreen({ route }) {
  const { user } = route.params;
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    saveRecentlyViewed(user);
  }, [user]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: user.image }} style={styles.avatar} />
      <Text style={styles.name}>
        {user.firstName} {user.lastName}
      </Text>
      <Text style={styles.text}>Email: {user.email}</Text>
      <Text style={styles.text}>Phone: {user.phone}</Text>
      <Text style={styles.text}>Company: {user.company?.name}</Text>
      <Text style={styles.text}>
        Address: {user.address?.address}, {user.address?.city}
      </Text>
      <Text style={styles.text}>Age: {user.age}</Text>
      <Text style={styles.text}>Gender: {user.gender}</Text>
      <View style={styles.button}>
        <Button
          title={isFavorite(user.id) ? "Remove Favorite" : "Add Favorite"}
          onPress={() => toggleFavorite(user.id)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center" },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#eee",
  },
  name: { fontSize: 24, fontWeight: "700", marginVertical: 12 },
  text: { fontSize: 15, marginTop: 8, alignSelf: "stretch" },
  button: { marginTop: 24, alignSelf: "stretch" },
});
