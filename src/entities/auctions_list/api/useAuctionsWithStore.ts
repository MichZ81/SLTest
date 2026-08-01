import { useEffect } from 'react';
import { useAuctionsQuery } from './react-query';
import { useAuctionsStore } from '../store';
import type { AuctionListRequest } from '../model/base';

/**
 * Custom hook that combines React Query data fetching with Zustand store management
 * @param params - Request parameters for fetching auctions
 * @returns Object containing both React Query results and Zustand store state
 */
export const useAuctionsWithStore = (params: AuctionListRequest) => {
  console.log(124, params);
  // Get Zustand store actions
  const {
    setAuctions,
    setLoading,
    setError,
    setMeta,
    clearAuctions
  } = useAuctionsStore.getState();

  // Use React Query to fetch data
  const queryResult = useAuctionsQuery(params);
  const {data, error, isLoading} = queryResult;
  console.log(654, data);

   // Sync React Query data with Zustand store
   useEffect(() => {
     if (data) {
       setAuctions(data.data);
       setMeta(data.meta);
       setError(null);
     }
   }, [data, setAuctions, setMeta, setError]);

  // Sync error state with Zustand
  useEffect(() => {
    if (error) {
      setError(error);
    }
  }, [error, setError]);

  // Sync loading state with Zustand
  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading, setLoading]);

  return {
    // React Query results
    ...queryResult,
    // Zustand store state (for convenience)
    auctions: useAuctionsStore(state => state.auctions),
    loading: useAuctionsStore(state => state.loading),
    error: useAuctionsStore(state => state.error),
    meta: useAuctionsStore(state => state.meta),
    // Store actions
    clearAuctions: () => {
      clearAuctions();
      queryResult.refetch();
    }
  };
};

// Export the original React Query hook for direct usage
export * from './react-query';
