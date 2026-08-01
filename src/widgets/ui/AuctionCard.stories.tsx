import AuctionCard from './AuctionCard';

export default {
  title: 'Widgets/AuctionCard',
  component: AuctionCard,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['Request', 'Up', 'Down', 'FixPrice', 'Unknown'],
    },
    status: {
      control: { type: 'select' },
      options: ['Planning', 'Auction', 'DeterminateWinner', 'WaitDeal', 'InProgress', 'Finished', 'Stopped', 'Canceled', 'Unknown'],
    },
    tradingStatus: {
      control: { type: 'select' },
      options: ['NotParticipating', 'Leading', 'Losing', 'Winner', 'Confirmed', 'OnPending', 'ChoosingWinner', 'Accepted', 'Unknown'],
    },
  },
};

export const Default = {
  args: {
    id: 12345,
    type: 'Down',
    status: 'Auction',
    tradingStatus: 'Leading',
    route: {
      loadCity: 'Москва',
      unloadCity: 'Санкт-Петербург',
      loadDate: '2026-08-05T09:00:00',
      unloadDate: '2026-08-06T18:00:00'
    },
    cargo: {
      name: 'Электроника',
      weight: 5.5,
      volume: 20.0,
      bodyType: 'тентованный'
    },
    price: {
      current: 45000,
      pricePerKm: 120,
      step: 500
    },
    hasUserBet: true,
    canMakeBet: true,
    onPrimaryAction: () => alert('Primary action clicked'),
  },
};

export const NewAuction = {
  args: {
    ...Default.args,
    id: 11111,
    type: 'Request',
    status: 'Planning',
    tradingStatus: 'NotParticipating',
    hasUserBet: false,
    canMakeBet: true,
    cargo: {
      name: 'Продукты',
      weight: 8.0,
      volume: 30.0,
      bodyType: 'рефрижератор'
    },
    price: {
      current: 30000,
      pricePerKm: 95,
      step: 300
    },
  },
};

export const FinishedAuction = {
  args: {
    ...Default.args,
    id: 67890,
    type: 'Up',
    status: 'Finished',
    tradingStatus: 'Winner',
    hasUserBet: true,
    canMakeBet: false,
    cargo: {
      name: 'Мебель',
      weight: 12.0,
      volume: 45.0,
      bodyType: 'фургон'
    },
    price: {
      current: 75000,
      pricePerKm: 180,
      step: 1000
    },
  },
};