// Main auction models

import type { BaseAuctionItem, BaseOrganization, BaseRoutePoint, BaseCargo, BaseTrading, BasePayment } from './base';
import type { AuctionType, BidMeasurementType } from './enums';

// Main auction list item
export interface AuctionListItem {
    main: AuctionListItemMain;
    organizer: AuctionListItemOrganizer;
    route: AuctionListItemRoute;
    cargo: AuctionListItemCargo;
    trading: AuctionListItemTrading;
    payment: AuctionListItemPayment;
}

// Main auction data
export interface AuctionListItemMain extends BaseAuctionItem {
    auc_type: AuctionType;
    priority_sort: number;
    is_assembly: boolean;
    price_per_km: number | null;
}

// Organizer information
export interface AuctionListItemOrganizer extends BaseOrganization {
    is_hide_organization: boolean;
}

// Route information
export interface AuctionListItemRoute {
    load: AuctionListItemRoutePoint;
    unload: AuctionListItemRoutePoint;
}

// Route point (loading/unloading)
export interface AuctionListItemRoutePoint extends BaseRoutePoint {
    points_count?: number;
}

// Cargo details
export interface AuctionListItemCargo extends BaseCargo {
    conics?: number | null;
    belts?: number | null;
    adr?: number | null;
    coupling?: boolean | null;
    air_pass?: boolean | null;
    low_loader?: boolean | null;
    additional_load?: boolean | null;
    temp_from?: number | null;
    temp_to?: number | null;
    loading_types?: AuctionListItemCargoLoadingType;
    docs?: AuctionListItemCargoDocs;
    car?: AuctionListItemCargoCar | null;
}

// Cargo loading types
export interface AuctionListItemCargoLoadingType {
    side: boolean;
    top: boolean;
    rear: boolean;
    full: boolean;
}

// Cargo documents
export interface AuctionListItemCargoDocs {
    tir: boolean;
    cmr: boolean;
    t1: boolean;
    med: boolean;
}

// Cargo car requirements
export interface AuctionListItemCargoCar {
    type: string;
    weight?: number;
    volume?: number;
    width?: number;
    length?: number;
    height?: number;
}

// Trading details
export interface AuctionListItemTrading extends BaseTrading {
    bid_measurement_type?: BidMeasurementType | null;
    hide_bets_history?: boolean;
    hide_places?: boolean;
    no_view_cargo_price?: boolean;
    hide_points_address_and_contacts?: boolean;
    direction?: string | null;
    comment?: string | null;
    red_bet_with_vat?: boolean;
    red_bet_no_vat?: boolean;
    is_last_bet_with_vat?: boolean | null;
    price?: AuctionListItemTradingPrice | null;
    your?: AuctionListItemTradingYour | null;
}

// Trading price information
export interface AuctionListItemTradingPrice {
    start: number | null;
    start_no_vat?: number | null;
    current: number | null;
    current_no_vat: number | null;
    available?: number | null;
    available_no_vat?: number | null;
    min?: number | null;
    min_no_vat?: number | null;
    max?: number | null;
    max_no_vat?: number | null;
    step?: number | null;
    step_no_vat?: number | null;
    price_per_km?: number | null;
}

// Trading user information
export interface AuctionListItemTradingYour {
    bet: boolean;
    last_bet: number | null;
    last_bet_with_vat?: number | null;
    win?: boolean;
}

// Payment details
export interface AuctionListItemPayment extends BasePayment {
    consignor?: string | null;
    consignee?: string | null;
}

// Pagination metadata
export interface AuctionListMeta {
    current_page: number;
    from: number;
    last_page: number;
    per_page: number;
    to: number;
    total: number;
}

// Main response wrapper
export interface AuctionListResponseBase {
    data: AuctionListItem[];
    meta: AuctionListMeta;
}
