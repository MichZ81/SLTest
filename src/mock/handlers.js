import { http, HttpResponse } from 'msw';
import auctions from '../mock/auctions_list.json';

export const handlers = [
    http.post('/auctions/list', ({request}) => {
        return HttpResponse.json({...auctions, status: 200});
    }),
    http.get('/auctions/:auctionUuid', ({params}) => {
        const { auctionUuid } = params;
        const auctionId = parseInt(auctionUuid);

        if (isNaN(auctionId)) {
            return new HttpResponse(null, { status: 400 });
        }

        const foundAuction = auctions.data.find(auction => auction.main.id === auctionId);

        if (!foundAuction) {
            return new HttpResponse(null, { status: 404 });
        }

        return HttpResponse.json({ data: foundAuction });
    })
];
