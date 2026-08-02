import { useQuery } from '@tanstack/react-query';
import type { UseQueryOptions, QueryClient } from '@tanstack/react-query';
import { fetchAuctionDetailApi } from './fetchAuctionDetailApi';
import type { AuctionDetailRequest, AuctionDetailResponse } from '../model/base';

// Query keys
export const AUCTION_DETAIL_QUERY_KEY = 'auctionDetail';

// React Query hook for fetching single auction detail
export const useAuctionDetailQuery = (
  params: AuctionDetailRequest,
  options?: UseQueryOptions<AuctionDetailResponse, Error>
) => {
  return useQuery<AuctionDetailResponse, Error>({
    queryKey: [AUCTION_DETAIL_QUERY_KEY, params.auctionUuid],
    queryFn: () => fetchAuctionDetailApi(params),
    ...options
  });
};

// Prefetch function for auction detail
export const prefetchAuctionDetail = async (
  queryClient: QueryClient,
  params: AuctionDetailRequest
): Promise<void> => {
  await queryClient.prefetchQuery({
    queryKey: [AUCTION_DETAIL_QUERY_KEY, params.auctionUuid],
    queryFn: () => fetchAuctionDetailApi(params)
  });
};