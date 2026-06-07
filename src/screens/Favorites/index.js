import React from 'react';
import { FlatList, View } from 'react-native';
import EmptyState from '../../components/EmptyState';
import CustomerCard from '../../components/CustomerCard';
import { useFavorites } from '../../context/FavoritesContext';
import styles from './styles';

export default function FavoritesScreen({ navigation }) {
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <CustomerCard
            user={item}
            isFavorite={isFavorite(item.id)}
            onPress={() => navigation.navigate('CustomerDetail', { user: item })}
            onToggleFavorite={() => toggleFavorite(item)}
          />
        )}
        ListEmptyComponent={<EmptyState message="No favorite customers yet" />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}
