// Type aliases for auction models (using union types instead of enums)

export type AuctionType = "Request" | "Up" | "Down" | "FixPrice" | "Unknown";

export type AuctionStatus =
    "Planning" | "Auction" | "DeterminateWinner" | "WaitDeal" | "InProgress" |
    "Finished" | "Stopped" | "Canceled" | "Unknown";

export type TradingStatus =
    "NotParticipating" | "Leading" | "Losing" | "OnPending" | "Confirmed" |
    "ChoosingWinner" | "Winner" | "Accepted" | "Unknown";

export type BidMeasurementType = "PerRoute" | "PerKm" | "Unknown";
