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
  const [hasMore, setHasMore] = useState(true);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers(PAGE_SIZE, 0, searchText);
      const fetchedUsers = data.users || [];
      setCustomers(fetchedUsers);
      setPage(0);
      setHasMore(fetchedUsers.length < (data.total || 0));
    } catch (err) {
      setError(err?.message || 'Failed to fetch customers');
    } finally {
      setLoading(false);
    }
  }, [searchText]);

  useEffect(() => {
    loadInitial();
  }, [loadInitial]);

  const refresh = async () => {
    setRefreshing(true);
    setError(null);
    try {
      const data = await fetchUsers(PAGE_SIZE, 0, searchText);
      const fetchedUsers = data.users || [];
      setCustomers(fetchedUsers);
      setPage(0);
      setHasMore(fetchedUsers.length < (data.total || 0));
    } catch (err) {
      setError(err?.message || 'Failed to refresh customers');
    } finally {
      setRefreshing(false);
    }
  };

  const loadMore = async () => {
    if (loadingMore || !hasMore || loading) {
      return;
    }

    setLoadingMore(true);
    setError(null);
    const nextPage = page + 1;
    try {
      const data = await fetchUsers(PAGE_SIZE, nextPage * PAGE_SIZE, searchText);
      const newUsers = data.users || [];
      
      // Deduplicate loaded users just in case
      setCustomers(prev => {
        const merged = [...prev, ...newUsers];
        const unique = merged.reduce((acc, current) => {
          if (!acc.find(item => item.id === current.id)) {
            acc.push(current);
          }
          return acc;
        }, []);
        return unique;
      });

      setPage(nextPage);
      setHasMore(customers.length + newUsers.length < (data.total || 0));
    } catch (err) {
      setError(err?.message || 'Failed to load more customers');
    } finally {
      setLoadingMore(false);
    }
  };

  return {
    customers,
    loading,
    refreshing,
    loadingMore,
    error,
    hasMore,
    refresh,
    loadMore,
    reload: loadInitial,
    setError,
  };
}

