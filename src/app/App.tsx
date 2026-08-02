import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { routeTree } from '../routeTree.gen';
import './App.css';

// Create a client
const queryClient = new QueryClient();

// Set up the router
const router = createRouter({
  routeTree,
  context: {
    queryClient,
  },
  defaultPreload: 'intent',
});

// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="app-container">
        <header className="app-header">
          <h1>Smart Logistic Auctions</h1>
          <p>Auction Management System</p>
        </header>

        <main className="app-main">
          <RouterProvider router={router} />
        </main>

        <footer className="app-footer">
          <p>© {new Date().getFullYear()} Smart Logistic. All rights reserved.</p>
        </footer>
      </div>
    </QueryClientProvider>
  );
}

export default App;
