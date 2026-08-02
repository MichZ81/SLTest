import type { AuctionDetailRequest, AuctionDetailResponse } from '../model/base';

// API base URL - point to mock server running on port 3000
const API_BASE_URL = 'http://localhost:3000';

/**
 * Fetch detailed information about a single auction
 * @param params - Request parameters containing auctionUuid
 * @returns Promise with auction detail data
 */
export const fetchAuctionDetailApi = async (
  params: AuctionDetailRequest
): Promise<AuctionDetailResponse> => {
  try {
    const { auctionUuid } = params;
    const url = `${API_BASE_URL}/auctions/${auctionUuid}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.warn('Failed to fetch auction detail from API:', error);
    const errorWithCause = new Error(`Failed to fetch auction detail: ${error instanceof Error ? error.message : String(error)}`);
    throw errorWithCause;
  }
};