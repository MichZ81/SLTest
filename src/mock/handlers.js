import { http, HttpResponse } from 'msw';
import items from '../mock/auctions_list.json';

export const handlers = [
    http.post('/auctions/list', ({request}) => {
        console.log(request);
        console.log('items', items);
        return HttpResponse.json({body: items, status: 200});
    })
];