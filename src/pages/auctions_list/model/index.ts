// Main exports for auction models

export * from './base';
export * from './enums';
export * from './main';

// Export main types for convenience
export type {
    AuctionListItem,
    AuctionListItemMain,
    AuctionListItemOrganizer,
    AuctionListItemRoute,
    AuctionListItemRoutePoint,
    AuctionListItemCargo,
    AuctionListItemTrading,
    AuctionListItemPayment,
    AuctionListResponseBase,
    AuctionListMeta
} from './main';

export type {
    BaseAuctionItem,
    BaseOrganization,
    BaseRoutePoint,
    BaseCargo,
    BaseTrading,
    BasePayment
} from './base';

export type {
    AuctionType,
    AuctionStatus,
    TradingStatus,
    BidMeasurementType
} from './enums';
