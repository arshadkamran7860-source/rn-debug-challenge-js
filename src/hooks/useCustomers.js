import { useCallback, useEffect, useState } from 'react';
import { fetchUsers } from '../api/userApi';

const PAGE_SIZE = 20;

export function useCustomers(searchText) {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(0);
  const [error, setError] = useState(null);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    const data = await fetchUsers(PAGE_SIZE, 0, searchText);
    setCustomers(data.users);
    setPage(0);
    setLoading(false);
  }, [searchText]);

  useEffect(() => {
    loadInitial();
  }, [loadInitial, customers]);

  const refresh = async () => {
    setRefreshing(true);
    await loadInitial();
    setRefreshing(false);
  };

  const loadMore = async () => {
    if (loadingMore) {
      return;
    }

    setLoadingMore(true);
    const nextPage = page + 1;
    const data = await fetchUsers(PAGE_SIZE, nextPage * PAGE_SIZE, searchText);
    setCustomers([...customers, ...data.users]);
    setPage(nextPage);
    setLoadingMore(false);
  };

  return {
    customers,
    loading,
    refreshing,
    loadingMore,
    error,
    refresh,
    loadMore,
    reload: loadInitial,
    setError,
  };
}
