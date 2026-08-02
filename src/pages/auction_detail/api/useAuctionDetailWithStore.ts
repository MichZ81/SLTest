import { useEffect } from 'react';
import type { AuctionDetailRequest } from '../model';
import { useAuctionDetailQuery } from './react-query';
import { useAuctionDetailStore } from './store';

export const useAuctionDetailWithStore = (params: AuctionDetailRequest) => {
  const queryResult = useAuctionDetailQuery(params);
  const { data, error, isLoading } = queryResult;
  const { setAuction, setError, setLoading } = useAuctionDetailStore.getState();

  useEffect(() => {
    if (data?.data) {
      setAuction(params.auctionUuid, data.data);
    }
  }, [data, params.auctionUuid, setAuction]);

  useEffect(() => {
    setError(error || null);
  }, [error, setError]);

  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading, setLoading]);

  return {
    ...queryResult,
    auction: useAuctionDetailStore((state) => state.auction),
    auctionUuid: useAuctionDetailStore((state) => state.auctionUuid),
    loading: useAuctionDetailStore((state) => state.loading),
    storeError: useAuctionDetailStore((state) => state.error)
  };
};
