import React, { useState } from 'react';
import { AuctionsTable } from '../../../widgets/ui';
import type { AuctionCardProps, AuctionStatus, TradingStatus } from '../../../widgets/model/auction_card';
import { useAuctionsWithStore } from '../../../entities/auctions_list/api';
import type { AuctionListItem } from '../../../entities/auctions_list/model/main';

// Helper function to map store data to AuctionCardProps format
function mapAuctionToCardProps(auction: AuctionListItem): AuctionCardProps {
  // Map status strings to AuctionStatus type
  const statusMap: Record<string, AuctionStatus> = {
    'Planning': 'Planning',
    'Auction': 'Auction',
    'DeterminateWinner': 'DeterminateWinner',
    'WaitDeal': 'WaitDeal',
    'InProgress': 'InProgress',
    'Finished': 'Finished',
    'Stopped': 'Stopped',
    'Canceled': 'Canceled',
    'Unknown': 'Unknown'
  };

  // Map trading status strings to TradingStatus type
  const tradingStatusMap: Record<string, TradingStatus> = {
    'NotParticipating': 'NotParticipating',
    'Leading': 'Leading',
    'Losing': 'Losing',
    'Winner': 'Winner',
    'Confirmed': 'Confirmed',
    'OnPending': 'OnPending',
    'ChoosingWinner': 'ChoosingWinner',
    'Accepted': 'Accepted',
    'Unknown': 'Unknown'
  };

  return {
    id: auction.main.id,
    type: auction.main.auc_type,
    status: statusMap[auction.trading.status || 'Unknown'] || 'Unknown',
    tradingStatus: tradingStatusMap[auction.trading.status_mobile || 'Unknown'] || 'Unknown',
    route: {
      loadCity: auction.route.load.city || 'Не указано',
      unloadCity: auction.route.unload.city || 'Не указано',
      loadDate: auction.main.cargo_date,
      unloadDate: auction.route.unload.date || auction.main.cargo_date,
    },
    cargo: {
      name: auction.cargo.name || 'Не указано',
      weight: auction.cargo.weight || 0,
      volume: auction.cargo.volume || 0,
      bodyType: auction.cargo.body_type || 'Не указано',
    },
    price: {
      current: auction.trading.price?.current || 0,
      pricePerKm: auction.main.price_per_km || undefined,
      step: auction.trading.price?.current_no_vat || 0,
    },
    hasUserBet: auction.trading.your?.bet || false,
    canMakeBet: auction.trading.can_set_bet || false,
  };
}

export default function AuctionsList() {
  const [page, setPage] = useState(1);

  // Use integrated hook that combines React Query with Zustand store
  const { auctions, loading, error, meta } = useAuctionsWithStore({
    page: page,
    per_page: 10,
    is_oldest: false
  });

  // Convert store data to format expected by AuctionsTable
  const auctionCardData: AuctionCardProps[] = auctions.map(mapAuctionToCardProps);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Список аукционов</h1>

      {error && (
        <div style={{ color: 'red', padding: '10px', backgroundColor: '#ffeeee', borderRadius: '4px', marginBottom: '10px' }}>
          <strong>Ошибка загрузки аукционов:</strong> {error.message}
          <button onClick={() => window.location.reload()} style={{ marginLeft: '10px' }}>
            Повторить попытку
          </button>
        </div>
      )}

      <AuctionsTable
        auctions={auctionCardData}
        page={page}
        totalPages={meta?.last_page || 1}
        onPageChange={setPage}
        loading={loading}
        error={error}
      />
    </div>
  );
}