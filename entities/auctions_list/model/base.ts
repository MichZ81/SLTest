// Base models for common fields across auction models

export interface BaseAuctionItem {
    id: number;
    cargo_num: string;
    cargo_date: string;
    order_uid: string;
    created_at: string;
}

export interface BaseOrganization {
    id?: number;
    inn?: string;
    name?: string;
    full_name?: string;
    subscriber_id?: number;
    subscriber_code?: string;
    organization_id?: number;
    organization_name?: string;
    organization_inn?: string;
    organization_kpp?: string;
}

export interface BaseRoutePoint {
    city?: string;
    address?: string;
    date?: string;
    city_gc_id?: number;
    points_count?: number;
}

export interface BaseCargo {
    name?: string;
    weight?: number;
    volume?: number;
    body_type?: string;
    truck_count?: number;
    is_cargo?: boolean;
    is_international?: boolean | null;
    containered?: boolean | null;
    incoterms?: string | null;
}

export interface BaseTrading {
    status?: string;
    status_mobile?: string;
    start_time?: string;
    stop_time?: string;
    can_set_bet?: boolean;
    allow_counter_bets?: boolean;
    is_bidder?: boolean;
    is_available?: boolean;
    is_accredited?: boolean;
    is_favorite?: boolean;
}

export interface BasePayment {
    form?: string;
    currency_code?: string;
    consignor?: string | null;
    consignee?: string | null;
}

// Request parameters for auction list
export interface AuctionListRequest {
    page?: number;
    per_page?: number;
    is_oldest?: boolean;
    sort?: Record<string, 'asc' | 'desc'> | null;
    status?: string[];
    mobile_statuses?: number[];
    statuses?: number[];
    cargo_num?: string;
    weight_from?: number;
    weight_to?: number;
    volume_from?: number;
    volume_to?: number;
    body_types?: string[];
    form_type?: string | null;
    is_international_shipment?: boolean;
    load_city?: string;
    load_gc_id?: number;
    load_range?: number;
    unload_city?: string;
    unload_gc_id?: number;
    unload_range?: number;
    load_date_from?: string;
    load_date_to?: string;
    unload_date_from?: string;
    unload_date_to?: string;
    create_date_from?: string;
    create_date_to?: string;
}
