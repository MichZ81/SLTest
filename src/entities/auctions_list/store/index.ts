import { create } from 'zustand';
import type {
  AuctionListItem,
  AuctionListMeta
} from '../model/main';
import type { AuctionListRequest } from '../model/base';
import type { AuctionStatus } from '../model/enums';

// Define the store interface
interface AuctionsStore {
  // State
  auctions: AuctionListItem[];
  loading: boolean;
  error: Error | null;
  meta: AuctionListMeta | null;

  // Actions
  fetchAuctions: (params: AuctionListRequest) => Promise<void>;
  setAuctions: (auctions: AuctionListItem[]) => void;
  clearAuctions: () => void;
  updateAuctionStatus: (auctionId: number, status: AuctionStatus) => void;
  addAuction: (auction: AuctionListItem) => void;
  removeAuction: (auctionId: number) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: Error | null) => void;
  setMeta: (meta: AuctionListMeta | null) => void;
}

// Create the store
export const useAuctionsStore = create<AuctionsStore>((set) => ({
  // Initial state
  auctions: [],
  loading: false,
  error: null,
  meta: null,

  // Action to fetch auctions (will be implemented with API calls)
  fetchAuctions: async (params: AuctionListRequest) => {
    try {
      set({ loading: true, error: null });

      // TODO: Replace with actual API call
      // const response = await fetchAuctionsApi(params);
      // set({
      //   auctions: response.data,
      //   meta: response.meta,
      //   loading: false
      // });

      // Mock implementation for now
      console.log('Fetching auctions with params:', params);
      set({
        auctions: [],
        meta: null,
        loading: false
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error : new Error('Failed to fetch auctions'),
        loading: false
      });
    }
  },

  // Set auctions directly
  setAuctions: (auctions: AuctionListItem[]) => set({ auctions }),

  // Clear all auctions
  clearAuctions: () => set({ auctions: [] }),

  // Update status of a specific auction
  updateAuctionStatus: (auctionId: number, status: AuctionStatus) => {
    set((state) => ({
      auctions: state.auctions.map((auction) =>
        auction.main.id === auctionId
          ? { ...auction, trading: { ...auction.trading, status } }
          : auction
      )
    }));
  },

  // Add a single auction
  addAuction: (auction: AuctionListItem) => {
    set((state) => ({
      auctions: [...state.auctions, auction]
    }));
  },

  // Remove auction by ID
  removeAuction: (auctionId: number) => {
    set((state) => ({
      auctions: state.auctions.filter((auction) => auction.main.id !== auctionId)
    }));
  },

  // Set loading state
  setLoading: (loading: boolean) => set({ loading }),

  // Set error state
  setError: (error: Error | null) => set({ error }),

  // Set meta information
  setMeta: (meta: AuctionListMeta | null) => set({ meta })
}));

// Export hooks for easier usage
export const useAuctions = () => useAuctionsStore((state) => state.auctions);
export const useAuctionsLoading = () => useAuctionsStore((state) => state.loading);
export const useAuctionsError = () => useAuctionsStore((state) => state.error);
export const useAuctionsMeta = () => useAuctionsStore((state) => state.meta);

// Export store actions
export const useAuctionsActions = () => ({
  fetchAuctions: useAuctionsStore.getState().fetchAuctions,
  setAuctions: useAuctionsStore.getState().setAuctions,
  clearAuctions: useAuctionsStore.getState().clearAuctions,
  updateAuctionStatus: useAuctionsStore.getState().updateAuctionStatus,
  addAuction: useAuctionsStore.getState().addAuction,
  removeAuction: useAuctionsStore.getState().removeAuction,
  setLoading: useAuctionsStore.getState().setLoading,
  setError: useAuctionsStore.getState().setError,
  setMeta: useAuctionsStore.getState().setMeta
});

// Export the main store for direct usage
export default useAuctionsStore;