// Base models for auction detail page
export interface AuctionDetail {
    main: {
        id: number;
        cargo_num: string;
        cargo_date: string;
        order_uid: string;
        created_at: string;
        auc_type: 'Request' | 'Up' | 'Down' | 'FixPrice' | 'Unknown';
        priority_sort: number;
        is_assembly: boolean;
        price_per_km: number | null;
    };
    organizer: {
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
        is_hide_organization?: boolean;
    };
    route: {
        load: {
            city?: string;
            address?: string;
            date?: string;
            city_gc_id?: number;
            points_count?: number;
        };
        unload: {
            city?: string;
            address?: string;
            date?: string;
            city_gc_id?: number;
            points_count?: number;
        };
    };
    cargo: {
        name?: string;
        weight?: number;
        volume?: number;
        body_type?: string;
        truck_count?: number;
        is_international?: boolean | null;
        containered?: boolean | null;
        incoterms?: string | null;
        conics?: number | null;
        belts?: number | null;
        adr?: number | null;
        coupling?: boolean | null;
        air_pass?: boolean | null;
        low_loader?: boolean | null;
        additional_load?: boolean | null;
        temp_from?: number | null;
        temp_to?: number | null;
        docs?: Record<string, boolean>;
        car?: {
            type?: string;
            weight?: number;
            volume?: number;
            width?: number;
            length?: number;
            height?: number;
        } | null;
    };
    trading: {
        status?: string;
        status_mobile?: string;
        start_time?: string;
        stop_time?: string;
        bid_measurement_type?: string | null;
        can_set_bet?: boolean;
        allow_counter_bets?: boolean;
        hide_bets_history?: boolean;
        hide_places?: boolean;
        no_view_cargo_price?: boolean;
        hide_points_address_and_contacts?: boolean;
        is_bidder?: boolean;
        is_available?: boolean;
        is_accredited?: boolean;
        is_favorite?: boolean;
        is_last_bet_with_vat?: boolean | null;
        red_bet_with_vat?: boolean;
        red_bet_no_vat?: boolean;
        price?: {
            start?: number | null;
            start_no_vat?: number | null;
            current?: number | null;
            current_no_vat?: number | null;
            available?: number | null;
            available_no_vat?: number | null;
            min?: number | null;
            min_no_vat?: number | null;
            max?: number | null;
            max_no_vat?: number | null;
            step?: number | null;
            step_no_vat?: number | null;
            price_per_km?: number | null;
        } | null;
        your?: {
            bet?: boolean;
            last_bet?: number | null;
            last_bet_with_vat?: number | null;
            win?: boolean;
        } | null;
    };
    payment: {
        form?: string;
        currency_code?: string;
        consignor?: string | null;
        consignee?: string | null;
    };
    contacts?: AuctionContact[];
    routes?: AuctionRoutePoint[];
    // Additional detailed information
    full_description?: string;
    special_requirements?: string[];
    additional_contacts?: AuctionContact[];
    bid_history?: BidHistoryItem[];
    documents?: AuctionDocument[];
    status_history?: StatusHistoryItem[];
    notes?: string;
    is_verified?: boolean;
    verification_date?: string;
    verification_method?: string;
    hide_bets_history?: boolean;
}

export interface AuctionContact {
    name?: string | null;
    position?: string;
    phone?: string | null;
    work_phone?: string | null;
    uid?: string | null;
    email?: string | null;
    preferred_contact_method?: 'phone' | 'email' | 'any';
}

export interface AuctionRoutePoint {
    row_num?: number;
    op_type?: 'Loading' | 'Unloading' | 'Unknown' | string;
    start_date?: string;
    end_date?: string;
    comment?: string | null;
    contractor?: string;
    contractor_inn?: string;
    location?: {
        city_name?: string;
        city_full_name?: string;
        city_gc_id?: number;
        loading_address?: string;
        lon?: number;
        lat?: number;
    };
    cargo?: {
        name?: string;
        package_name?: string;
        weight?: string;
        volume?: string;
        length?: string;
        width?: string;
        height?: string;
        oversized?: boolean;
        package_amount?: number | null;
    };
    contact?: {
        name?: string;
        phone?: string;
    };
}

export interface BidHistoryItem {
    id: number;
    bidder_id: number;
    bidder_name: string;
    amount: number;
    amount_with_vat: number;
    created_at: string;
    is_current_winner: boolean;
    bidder_rating?: number;
}

export interface AuctionDocument {
    id: number;
    name: string;
    type: 'contract' | 'specification' | 'certificate' | 'other';
    url: string;
    is_required: boolean;
    upload_date: string;
    description?: string;
}

export interface StatusHistoryItem {
    status: string;
    changed_at: string;
    changed_by?: string;
    reason?: string;
}

// Request parameters for single auction
export interface AuctionDetailRequest {
    auctionUuid: string;
}

// Response wrapper for single auction
export interface AuctionDetailResponse {
    data: AuctionDetail;
    success: boolean;
    message?: string;
}
