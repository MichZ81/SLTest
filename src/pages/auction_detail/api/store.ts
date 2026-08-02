import { create } from 'zustand';
import type { AuctionDetail } from '../model';

interface AuctionDetailStore {
  auction: AuctionDetail | null;
  auctionUuid: string | null;
  loading: boolean;
  error: Error | null;
  setAuction: (auctionUuid: string, auction: AuctionDetail) => void;
  clearAuction: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: Error | null) => void;
}

export const useAuctionDetailStore = create<AuctionDetailStore>((set) => ({
  auction: null,
  auctionUuid: null,
  loading: false,
  error: null,

  setAuction: (auctionUuid, auction) => set({
    auction,
    auctionUuid,
    error: null
  }),

  clearAuction: () => set({
    auction: null,
    auctionUuid: null,
    error: null
  }),

  setLoading: (loading) => set({ loading }),

  setError: (error) => set({ error })
}));

export const useAuctionDetail = () => useAuctionDetailStore((state) => state.auction);
export const useAuctionDetailLoading = () => useAuctionDetailStore((state) => state.loading);
export const useAuctionDetailError = () => useAuctionDetailStore((state) => state.error);
