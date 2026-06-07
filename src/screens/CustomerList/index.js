import React, { useState, useMemo } from 'react';
import {
  FlatList,
  View,
  ActivityIndicator,
} from 'react-native';
import CustomerCard from '../../components/CustomerCard';
import EmptyState from '../../components/EmptyState';
import ErrorState from '../../components/ErrorState';
import Loader from '../../components/Loader';
import CustomText from '../../components/CustomText';
import SearchInput from '../../components/SearchInput';
import { useCustomers } from '../../hooks/useCustomers';
import { useFavorites } from '../../context/FavoritesContext';
import { useDebounce } from '../../hooks/useDebounce';
import { scale } from '../../utils/responsive';
import styles from './styles';

const ITEM_HEIGHT = scale(94);

export default function CustomerListScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const debouncedSearch = useDebounce(searchText, 500);

  const {
    customers,
    loading,
    refreshing,
    loadingMore,
    error,
    refresh,
    loadMore,
    reload,
  } = useCustomers(debouncedSearch);

  const { isFavorite, toggleFavorite } = useFavorites();

  const renderItem = useMemo(() => {
    return ({ item }) => (
      <CustomerCard
        user={item}
        isFavorite={isFavorite(item.id)}
        onPress={() =>
          navigation.navigate('CustomerDetail', { user: item })
        }
        onToggleFavorite={() => toggleFavorite(item)}
      />
    );
  }, [navigation, isFavorite, toggleFavorite]);

  const keyExtractor = (item) => String(item.id);

  const getItemLayout = (data, index) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  });

  const listFooter = () => {
    if (!loadingMore) return <View style={styles.footerSpacing} />;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#6366f1" />
        <CustomText style={styles.footerText}>Loading more...</CustomText>
      </View>
    );
  };

  if (loading && customers.length === 0) {
    return (
      <View style={styles.center}>
        <Loader />
      </View>
    );
  }

  if (error && customers.length === 0) {
    return <ErrorState message={error} onRetry={reload} />;
  }

  return (
    <View style={styles.container}>
      <SearchInput
        placeholder="Search customers by name..."
        value={searchText}
        onChangeText={setSearchText}
      />

      <FlatList
        data={customers}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        onRefresh={refresh}
        refreshing={refreshing}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={<EmptyState message="No customers found" />}
        ListFooterComponent={listFooter}
        getItemLayout={getItemLayout}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={10}
        removeClippedSubviews={true}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}
