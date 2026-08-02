import type { AuctionListRequest } from '../model/base';
import type { AuctionListResponseBase } from '../model/main';

// API base URL - point to mock server running on port 3000
const API_BASE_URL = 'http://localhost:3000';

// Fetch auctions from real API
export const fetchAuctionsApi = async (
  params: AuctionListRequest
): Promise<AuctionListResponseBase> => {
  try {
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
  } catch (error) {
    console.warn('Failed to fetch from API, using mock data:', error);

    // Import mock data dynamically
    const mockData = (await import('../../../mock/auctions_list.json')) as { default: AuctionListResponseBase };

    // Return mock data in the expected format
    return {
      data: mockData.default.data,
      meta: mockData.default.meta
    };
  }
};
