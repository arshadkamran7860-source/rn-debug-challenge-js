import React, { useState, useCallback } from "react";
import { FlatList, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import CustomerCard from "../../components/CustomerCard";
import EmptyState from "../../components/EmptyState";
import { getRecentlyViewed } from "../../storage/recentlyViewedStorage";
import { useFavorites } from "../../context/FavoritesContext";
import styles from "./styles";

export default function RecentlyViewedScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const { isFavorite, toggleFavorite } = useFavorites();

  useFocusEffect(
    useCallback(() => {
      getRecentlyViewed().then(setUsers);
    }, [])
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => (
          <CustomerCard
            user={item}
            isFavorite={isFavorite(item.id)}
            onPress={() => navigation.navigate('CustomerDetail', { user: item })}
            onToggleFavorite={() => toggleFavorite(item)}
          />
        )}
        ListEmptyComponent={
          <EmptyState message="No recently viewed customers" />
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}
