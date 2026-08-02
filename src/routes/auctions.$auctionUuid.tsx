import { createFileRoute, redirect } from '@tanstack/react-router';
import { AuctionDetailPage } from '../pages/auction_detail';
import { AUCTION_DETAIL_QUERY_KEY, fetchAuctionDetailApi, useAuctionDetailStore } from '../pages/auction_detail';
import { AUCTIONS_QUERY_KEY, fetchAuctionsApi, useAuctionsStore } from '../pages/auctions_list';

const defaultAuctionsListParams = {
  page: 1,
  per_page: 10,
  is_oldest: false
};

export const Route = createFileRoute('/auctions/$auctionUuid')({
  beforeLoad: () => {
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    const isCurrentDocumentOnDetailPage = /^\/auctions\/[^/]+\/?$/.test(window.location.pathname);

    if (navigation?.type === 'reload' && isCurrentDocumentOnDetailPage) {
      throw redirect({ to: '/' });
    }
  },
  loader: async ({ context, params }) => {
    const [auctionDetail, auctionsList] = await Promise.all([
      context.queryClient.ensureQueryData({
        queryKey: [AUCTION_DETAIL_QUERY_KEY, params.auctionUuid],
        queryFn: () => fetchAuctionDetailApi({ auctionUuid: params.auctionUuid })
      }),
      context.queryClient.ensureQueryData({
        queryKey: [AUCTIONS_QUERY_KEY, defaultAuctionsListParams],
        queryFn: () => fetchAuctionsApi(defaultAuctionsListParams)
      })
    ]);

    useAuctionDetailStore.getState().setAuction(params.auctionUuid, auctionDetail.data);
    useAuctionsStore.getState().setAuctions(auctionsList.data);
    useAuctionsStore.getState().setMeta(auctionsList.meta);
    useAuctionsStore.getState().setError(null);

    return auctionDetail;
  },
  component: AuctionDetailPage,
});
