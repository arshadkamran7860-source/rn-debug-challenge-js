import React, { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  TextInput,
  View,
  Button,
  Text,
} from 'react-native';
import CustomerCard from '../components/CustomerCard';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import Loader from '../components/Loader';
import { useCustomers } from '../hooks/useCustomers';
import { useFavorites } from '../context/FavoritesContext';

export default function CustomerListScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const {
    customers,
    loading,
    refreshing,
    loadingMore,
    error,
    refresh,
    loadMore,
    reload,
  } = useCustomers(searchText);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading && customers.length === 0) {
    return <Loader />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={reload} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.topActions}>
        <Button
          title="Favorites"
          onPress={() => navigation.navigate('Favorites')}
        />
        <Button
          title="Recent"
          onPress={() => navigation.navigate('RecentlyViewed')}
        />
        <Button
          title="Device"
          onPress={() => navigation.navigate('DeviceInfo')}
        />
      </View>
      <TextInput
        placeholder="Search customers"
        value={searchText}
        onChangeText={text => {
          setSearchText(text);
        }}
        style={styles.search}
      />
      <FlatList
        data={customers}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => (
          <CustomerCard
            user={item}
            isFavorite={isFavorite(item.id)}
            onPress={() =>
              navigation.navigate('CustomerDetail', { user: item })
            }
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
        onRefresh={refresh}
        refreshing={refreshing}
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
        ListEmptyComponent={<EmptyState message="No customers found" />}
        ListFooterComponent={
          loadingMore ? (
            <Text style={styles.footer}>Loading more...</Text>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  topActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 8,
  },
  search: {
    margin: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  footer: { textAlign: 'center', padding: 16, color: '#555' },
});
