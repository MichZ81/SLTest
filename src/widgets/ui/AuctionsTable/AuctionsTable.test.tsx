import React from 'react';
import AuctionsTable from './index';

/**
 * Тестовый компонент для демонстрации AuctionsTable с разными состояниями
 */
export default function AuctionsTableDemo() {
  // Пример данных для нескольких аукционов
  const mockAuctions = [
    {
      id: 12345,
      type: 'Down' as const,
      status: 'Auction' as const,
      tradingStatus: 'Leading' as const,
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
      onPrimaryAction: () => console.log('Action clicked for auction 12345')
    },
    {
      id: 12346,
      type: 'Up' as const,
      status: 'Planning' as const,
      tradingStatus: 'NotParticipating' as const,
      route: {
        loadCity: 'Екатеринбург',
        unloadCity: 'Казань',
        loadDate: '2026-08-07T10:00:00',
        unloadDate: '2026-08-08T16:00:00'
      },
      cargo: {
        name: 'Мебель',
        weight: 12.0,
        volume: 45.0,
        bodyType: 'фургон'
      },
      price: {
        current: 38000,
        pricePerKm: 95,
        step: 1000
      },
      hasUserBet: false,
      canMakeBet: true,
      onPrimaryAction: () => console.log('Action clicked for auction 12346')
    },
    {
      id: 12347,
      type: 'Request' as const,
      status: 'Finished' as const,
      tradingStatus: 'Winner' as const,
      route: {
        loadCity: 'Новосибирск',
        unloadCity: 'Красноярск',
        loadDate: '2026-08-09T08:00:00',
        unloadDate: '2026-08-10T14:00:00'
      },
      cargo: {
        name: 'Продукты питания',
        weight: 8.0,
        volume: 30.0,
        bodyType: 'рефрижератор'
      },
      price: {
        current: 52000,
        step: 500
      },
      hasUserBet: true,
      canMakeBet: false,
      onPrimaryAction: () => console.log('Action clicked for auction 12347')
    }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>AuctionsTable Demo</h2>

      <h3>Список аукционов</h3>
      <AuctionsTable
        auctions={mockAuctions}
        page={1}
        totalPages={3}
      onPageChange={(page: number) => console.log('Page changed to:', page)}
      />

      <h3>Состояние загрузки</h3>
      <AuctionsTable
        auctions={[]}
        loading={true}
        sx={{ mt: 4 }}
      />

      <h3>Состояние ошибки</h3>
      <AuctionsTable
        auctions={[]}
        error={new Error('Failed to load auctions')}
        sx={{ mt: 4 }}
      />

      <h3>Пустой список</h3>
      <AuctionsTable
        auctions={[]}
        sx={{ mt: 4 }}
      />
    </div>
  );
}