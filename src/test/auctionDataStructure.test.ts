import { describe, it, expect, vi } from 'vitest';
import { useAuctionsWithStore } from '../entities/auctions_list/api/useAuctionsWithStore';
import { useAuctionsStore } from '../entities/auctions_list/store';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { AuctionListResponseBase } from '../entities/auctions_list/model/main';

// Mock the React Query hook
import { useAuctionsQuery } from '../entities/auctions_list/api/react-query';

vi.mock('../entities/auctions_list/api/react-query');

describe('useAuctionsWithStore - Data Structure Fix', () => {
  it('should correctly extract data from queryResult', async () => {
    // Reset store before test
    useAuctionsStore.getState().clearAuctions();

    const queryClient = new QueryClient();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );

    const { result } = renderHook(
      () => useAuctionsWithStore({ page: 1, per_page: 20 }),
      { wrapper }
    );

    // Wait for the effect to run
    await waitFor(() => {
      // Check that auctions were set correctly from queryResult.data.data
      const auctions = useAuctionsStore.getState().auctions;
      expect(auctions).toHaveLength(1);
      expect(auctions[0].main.cargo_num).toBe("TEST001");

      // Check that meta was set correctly from queryResult.data.meta
      const meta = useAuctionsStore.getState().meta;
      expect(meta).not.toBeNull();
      expect(meta?.current_page).toBe(1);
      expect(meta?.total).toBe(1);
    });
  });

  it('should handle missing data gracefully', async () => {
    // Mock empty data
    vi.mocked(useAuctionsQuery as any).mockReturnValueOnce({
      data: undefined,
      isLoading: false,
      error: null,
      refetch: vi.fn(),
    });

    const queryClient = new QueryClient();
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );

    const { result } = renderHook(
      () => useAuctionsWithStore({ page: 1, per_page: 20 }),
      { wrapper }
    );

    // Should not crash and should not set any data
    await waitFor(() => {
      const auctions = useAuctionsStore.getState().auctions;
      // Auctions should remain empty since data is undefined
      expect(auctions).toHaveLength(0);
    });
  });
});