import { useAuctionsQuery } from '../api';

export default function AuctionsList() {
  // Use React Query hook instead of Zustand store
  const { data, isLoading, isError, error } = useAuctionsQuery({
    page: 1,
    per_page: 20
  });

  const auctions = data?.data || [];
  const meta = data?.meta;

  if (isLoading) {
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
            <li key={auction.main.id}>
              <div>Auction #{auction.main.id}</div>
              <div>Status: {auction.trading.status}</div>
              <div>Cargo: {auction.cargo.name}</div>
              <div>Route: {auction.route.load.city} → {auction.route.unload.city}</div>
              <div>Date: {auction.main.cargo_date}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
