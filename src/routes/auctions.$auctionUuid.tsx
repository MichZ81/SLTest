import { createFileRoute } from '@tanstack/react-router';
import { AuctionDetailPage } from '../pages/auction_detail';
import { AUCTION_DETAIL_QUERY_KEY, fetchAuctionDetailApi } from '../pages/auction_detail';

export const Route = createFileRoute('/auctions/$auctionUuid')({
  loader: ({ context, params }) => context.queryClient.ensureQueryData({
    queryKey: [AUCTION_DETAIL_QUERY_KEY, params.auctionUuid],
    queryFn: () => fetchAuctionDetailApi({ auctionUuid: params.auctionUuid })
  }),
  component: AuctionDetailPage,
});
