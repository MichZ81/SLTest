import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

// Get current directory path
const __filename = fileURLToPath(import.meta.url);
const __dirname = resolve(__filename, '..');

// Load mock data from JSON file
const auctionsData = JSON.parse(
  readFileSync(resolve(__dirname, 'auctions_list.json'), 'utf-8')
);

// Create handlers for auction endpoints
const handlers = [
  // POST /auctions/list - Filter auctions (original endpoint)
  http.post('/auctions/list', async ({ request }) => {
    try {
      const filters = await request.json();
      console.log('Received filters:', filters);

      // Filter auctions based on request criteria
      let filteredAuctions = [...auctionsData];

      if (filters.status) {
        filteredAuctions = filteredAuctions.filter(
          auction => auction.status === filters.status
        );
      }

      if (filters.cargoType) {
        filteredAuctions = filteredAuctions.filter(
          auction => auction.cargoType === filters.cargoType
        );
      }

      if (filters.minPrice) {
        filteredAuctions = filteredAuctions.filter(
          auction => auction.currentPrice >= filters.minPrice
        );
      }

      return HttpResponse.json({
        success: true,
        data: filteredAuctions,
        total: filteredAuctions.length
      });
    } catch (error) {
      console.error('Error processing auction filter request:', error);
      return HttpResponse.json(
        {
          success: false,
          error: 'Invalid request format',
          details: error.message
        },
        { status: 400 }
      );
    }
  })
];

// Set up the MSW server
const server = setupServer(...handlers);

// Start the server
server.listen({ onUnhandledRequest: 'bypass' });
console.log('🚀 Mock auction server is running');
console.log('📡 Listening for requests...');
console.log('🔌 Press Ctrl+C to stop the server\\n');

// Keep the server running
let isRunning = true;

// Handle graceful shutdown
function shutdown() {
  if (!isRunning) return;
  isRunning = false;

  console.log('\\n🛑 Shutting down mock server...');
  server.close();
  console.log('✅ Server stopped gracefully');
  process.exit(0);
}

// Handle process signals
process.on('SIGINT', () => {
  console.log('\\n🟡 Received SIGINT (Ctrl+C)');
  shutdown();
});

process.on('SIGTERM', () => {
  console.log('\\n🟡 Received SIGTERM');
  shutdown();
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  shutdown();
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (error) => {
  console.error('❌ Unhandled Rejection:', error);
});

// Keep the process alive
const interval = setInterval(() => {
  if (!isRunning) {
    clearInterval(interval);
    return;
  }
  // Just keep the event loop active
}, 1000);

// Export handlers for testing
export { handlers, server };
