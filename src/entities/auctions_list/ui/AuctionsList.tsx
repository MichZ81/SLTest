import { useAuctionsWithStore } from '../api';

export default function AuctionsList() {
  // Use integrated hook that combines React Query with Zustand store
  const { auctions, meta, loading, error, isError } = useAuctionsWithStore({
    page: 1,
    per_page: 20
  });
  console.log(123, auctions);

  if (loading) {
    return <div>Loading auctions...</div>;
  }

  if (isError) {
    return <div>Error: {error?.message}</div>;
  }

  return (
    <div className="auctions-list">
      <h2>Auctions List</h2>
      {meta && (
        <p>Showing {meta.from}-{meta.to} of {meta.total} auctions</p>
      )}
      <p>Total auctions loaded: {auctions.length}</p>

      {auctions.length === 0 ? (
        <div>No auctions found</div>
      ) : (
        <ul>
          {auctions.map((auction) => (
            <li key={auction.id}>
              <div>Auction #{auction.id}</div>
              <div>Status: {auction.trading.status}</div>
              <div>Cargo: {auction.cargo.name}</div>
              <div>Route: {auction.route.load.city} → {auction.route.unload.city}</div>
              <div>Date: {auction.cargo_date}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
