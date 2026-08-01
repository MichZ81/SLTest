import type { AuctionListRequest } from '../model/base';
import type { AuctionListResponseBase } from '../model/main';
import { testAuctionData } from '../model/test';

// API base URL - point to mock server running on port 3000
const API_BASE_URL = 'http://localhost:3000';

// Fetch auctions from real API
export const fetchAuctionsApi = async (
  params: AuctionListRequest
): Promise<AuctionListResponseBase> => {
  const url = `${API_BASE_URL}/auctions/list`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(params)
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

// Export for testing
export { testAuctionData };

// Re-export React Query hooks
export * from './react-query';

// Export the integrated hook
export * from './useAuctionsWithStore';
