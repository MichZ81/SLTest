import { createFileRoute } from '@tanstack/react-router';
import { AuctionsList } from '../pages/auctions_list';

export const Route = createFileRoute('/')({
  component: List,
});

// eslint-disable-next-line react-refresh/only-export-components
function List() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Список аукционов</h1>
      <AuctionsList />
    </div>
  );
};