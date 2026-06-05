import React, { useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import EmptyState from '../components/EmptyState';
import CustomerCard from '../components/CustomerCard';
import { useFavorites } from '../context/FavoritesContext';
import { fetchUsers } from '../api/userApi';

export default function FavoritesScreen() {
  const { favoriteIds, isFavorite, toggleFavorite } = useFavorites();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers(100, 0).then(data => {
      setUsers(data.users.filter(user => favoriteIds.includes(user.id)));
    });
  }, [favoriteIds]);

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <FlatList
        data={users}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <CustomerCard
            user={item}
            isFavorite={isFavorite(item.id)}
            onPress={() => {}}
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        ListEmptyComponent={<EmptyState message="No favorite customers yet" />}
      />
    </View>
  );
}
