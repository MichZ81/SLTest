import { useQuery, useMutation } from '@tanstack/react-query';
import type { UseQueryOptions, UseMutationOptions } from '@tanstack/react-query';
import { fetchAuctionsApi } from './index';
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

// React Query mutation for adding/updating auctions
export const useUpdateAuctionMutation = (
  options?: UseMutationOptions<AuctionListResponseBase, Error, { auctionId: number; data: Partial<AuctionListResponseBase> }>
) => {
  return useMutation<AuctionListResponseBase, Error, { auctionId: number; data: Partial<AuctionListResponseBase> }>({
    mutationFn: async ({ auctionId, data }) => {
      // In a real implementation, this would call the actual API endpoint
      // For now, we'll simulate a successful update
      console.log(`Updating auction ${auctionId} with data:`, data);

      // Return mock response
      return {
        data: [],
        meta: {
          current_page: 1,
          from: 1,
          last_page: 1,
          per_page: 20,
          to: 1,
          total: 1
        }
      };
    },
    ...options
  });
};

// React Query mutation for deleting auctions
export const useDeleteAuctionMutation = (
  options?: UseMutationOptions<{ success: boolean }, Error, number>
) => {
  return useMutation<{ success: boolean }, Error, number>({
    mutationFn: async (auctionId) => {
      // In a real implementation, this would call the actual API endpoint
      console.log(`Deleting auction ${auctionId}`);

      // Return mock response
      return { success: true };
    },
    ...options
  });
};

// React Query mutation for creating auctions
export const useCreateAuctionMutation = (
  options?: UseMutationOptions<AuctionListResponseBase, Error, unknown>
) => {
  return useMutation<AuctionListResponseBase, Error, unknown>({
    mutationFn: async (auctionData: unknown) => {
      // In a real implementation, this would call the actual API endpoint
      console.log('Creating new auction:', auctionData);

      // Return mock response
      return {
        data: [],
        meta: {
          current_page: 1,
          from: 1,
          last_page: 1,
          per_page: 20,
          to: 1,
          total: 1
        }
      };
    },
    ...options
  });
};

// Prefetch function for auctions
export const prefetchAuctions = async (queryClient: unknown, params: AuctionListRequest) => {
  if (typeof queryClient === 'object' && queryClient !== null && 'prefetchQuery' in queryClient) {
    await (queryClient as { prefetchQuery: (options: { queryKey: unknown[], queryFn: () => Promise<AuctionListResponseBase> }) => Promise<void> }).prefetchQuery({
      queryKey: [AUCTIONS_QUERY_KEY, params],
      queryFn: () => fetchAuctionsApi(params)
    });
  }
};
