import { useQuery } from '@tanstack/react-query';
import type { UseQueryOptions } from '@tanstack/react-query';
import { fetchAuctionsApi } from './fetchAuctionApi';
import type { AuctionListRequest } from '../model/base';
import type { AuctionListResponseBase } from '../model/main';

// Query keys
export const AUCTIONS_QUERY_KEY = 'auctions';

// React Query hook for fetching auctions
export const useAuctionsQuery = (
  params: AuctionListRequest,
  options?: UseQueryOptions<AuctionListResponseBase, Error>
) => {
  return useQuery<AuctionListResponseBase, Error>({
    queryKey: [AUCTIONS_QUERY_KEY, params],
    queryFn: () => fetchAuctionsApi(params),
    ...options
  });
};
