import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AuctionsList from '../../entities/auctions_list/ui/AuctionsList';
import './App.css';

// Create a client
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="app-container">
        <header className="app-header">
          <h1>Smart Logistic Auctions</h1>
          <p>Auction Management System</p>
        </header>

        <main className="app-main">
          <AuctionsList />
        </main>

        <footer className="app-footer">
          <p>© {new Date().getFullYear()} Smart Logistic. All rights reserved.</p>
        </footer>
      </div>
    </QueryClientProvider>
  );
}

export default App;
