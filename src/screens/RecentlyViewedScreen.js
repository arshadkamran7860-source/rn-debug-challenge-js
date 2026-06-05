import React, { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import CustomerCard from "../components/CustomerCard";
import EmptyState from "../components/EmptyState";
import { getRecentlyViewed } from "../storage/recentlyViewedStorage";
import { useFavorites } from "../context/FavoritesContext";

export default function RecentlyViewedScreen() {
  const [users, setUsers] = useState([]);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    getRecentlyViewed().then(setUsers);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <FlatList
        data={users}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => (
          <CustomerCard
            user={item}
            isFavorite={isFavorite(item.id)}
            onPress={() => {}}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        ListEmptyComponent={
          <EmptyState message="No recently viewed customers" />
        }
      />
    </View>
  );
}
