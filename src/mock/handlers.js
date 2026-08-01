import { http, HttpResponse } from 'msw';
import auctions from '../mock/auctions_list.json';

export const handlers = [
    http.post('/auctions/list', ({request}) => {
        return HttpResponse.json({...auctions, status: 200});
    })
];