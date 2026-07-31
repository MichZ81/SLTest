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

// Transform mock data to match expected auction data structure
function transformAuctionData(mockAuction) {
  return {
    main: {
      id: parseInt(mockAuction.id.replace('auc-', '')),
      cargo_num: mockAuction.id.toUpperCase(),
      cargo_date: mockAuction.startDate,
      auc_type: mockAuction.status === 'active' ? 'Down' : 'Finished',
      order_uid: '3a05d045-0e67-4f85-b20a-de81d18bba7a',
      created_at: mockAuction.createdAt,
      priority_sort: 0,
      is_assembly: false,
      price_per_km: mockAuction.currentPrice / 1000,
    },
    organizer: {
      subscriber_id: 98,
      organization_id: 340,
      organization_name: 'ЛИМ',
      organization_inn: '7703769184',
      organization_kpp: '770301001',
      is_hide_organization: false,
    },
    route: {
      load: {
        city: mockAuction.origin.city,
        address: mockAuction.origin.address,
        date: mockAuction.startDate,
        city_gc_id: 59,
        points_count: 1,
      },
      unload: {
        city: mockAuction.destination.city,
        address: mockAuction.destination.address,
        date: mockAuction.endDate,
        city_gc_id: 100,
        points_count: 1,
      },
    },
    cargo: {
      name: mockAuction.title,
      weight: mockAuction.weight / 1000,
      volume: mockAuction.volume,
      body_type: 'тентованный',
      truck_count: 1,
      is_cargo: true,
      is_international: null,
      containered: false,
    },
    trading: {
      status: mockAuction.status === 'active' ? 'Auction' : 'Finished',
      status_mobile: 'NotParticipating',
      start_time: mockAuction.startDate,
      stop_time: mockAuction.endDate,
      can_set_bet: mockAuction.status === 'active',
      allow_counter_bets: true,
      is_bidder: false,
      is_available: mockAuction.status === 'active',
      is_accredited: false,
      is_favorite: false,
    },
    payment: {
      form: 'Безналичная с НДС',
      currency_code: '643',
      consignor: null,
      consignee: null,
    },
  };
}

// Create handlers for auction endpoints
const handlers = [
  // POST /auctions/list - Filter auctions with pagination
  
];

// Set up the MSW server
const server = setupServer(
  http.post('/auctions/list', async ({ request }) => {
    console.log(111)
    try {
      const params = await request.json();
      console.log('Received auction list request with params:', params);

      // Transform all auctions to proper format
      const transformedAuctions = auctionsData.map(transformAuctionData);

      // Filter auctions based on request criteria
      let filteredAuctions = [...transformedAuctions];

      // Apply filters
      if (params.status && params.status.length > 0) {
        filteredAuctions = filteredAuctions.filter(
          auction => params.status.includes(auction.trading.status)
        );
      }

      if (params.cargoType) {
        filteredAuctions = filteredAuctions.filter(
          auction => auction.cargo.name.toLowerCase().includes(params.cargoType.toLowerCase())
        );
      }

      if (params.minPrice) {
        filteredAuctions = filteredAuctions.filter(
          auction => auction.cargo.weight >= params.minPrice / 1000
        );
      }

      // Apply pagination
      const page = params.page || 1;
      const perPage = params.per_page || 20;
      const totalItems = filteredAuctions.length;
      const totalPages = Math.ceil(totalItems / perPage);
      const startIndex = (page - 1) * perPage;
      const endIndex = startIndex + perPage;
      const paginatedAuctions = filteredAuctions.slice(startIndex, endIndex);

      // Calculate pagination metadata
      const from = startIndex + 1;
      const to = Math.min(endIndex, totalItems);

      // Return response in proper format
      return HttpResponse.json({
        data: paginatedAuctions,
        meta: {
          current_page: page,
          from: from,
          last_page: totalPages,
          per_page: perPage,
          to: to,
          total: totalItems
        }
      });
    } catch (error) {
      console.error('Error processing auction list request:', error);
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
);

// Start the server on port 3000
server.listen({
  onUnhandledRequest: 'bypass',
  port: 3000
});
console.log('🚀 Mock auction server is running');
console.log('📡 Listening on port 3000 for requests...');
console.log('🔌 Press Ctrl+C to stop the server\n');

// Keep the server running
let isRunning = true;

// Handle graceful shutdown
function shutdown() {
  if (!isRunning) return;
  isRunning = false;

  console.log('\n🛑 Shutting down mock server...');
  server.close();
  console.log('✅ Server stopped gracefully');
  process.exit(0);
}

// Handle process signals
process.on('SIGINT', () => {
  console.log('\n🟡 Received SIGINT (Ctrl+C)');
  shutdown();
});

process.on('SIGTERM', () => {
  console.log('\n🟡 Received SIGTERM');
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