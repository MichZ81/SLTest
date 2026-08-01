import React from 'react';
import AuctionCard from './AuctionCard';

/**
 * Тестовый компонент для демонстрации AuctionCard с разными состояниями
 */
export default function AuctionCardDemo() {
  // Пример данных для активного аукциона
  const activeAuction = {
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
    canMakeBet: true
  };

  // Пример данных для завершённого аукциона
  const finishedAuction = {
    id: 67890,
    type: 'Up' as const,
    status: 'Finished' as const,
    tradingStatus: 'Winner' as const,
    route: {
      loadCity: 'Екатеринбург',
      unloadCity: 'Казань',
      loadDate: '2026-08-03T08:00:00',
      unloadDate: '2026-08-04T17:00:00'
    },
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
    hasUserBet: true,
    canMakeBet: false
  };

  // Пример данных для нового аукциона без ставки
  const newAuction = {
    id: 11111,
    type: 'Request' as const,
    status: 'Planning' as const,
    tradingStatus: 'NotParticipating' as const,
    route: {
      loadCity: 'Новосибирск',
      unloadCity: 'Красноярск',
      loadDate: '2026-08-10T10:00:00',
      unloadDate: '2026-08-12T16:00:00'
    },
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
    hasUserBet: false,
    canMakeBet: true
  };

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h1>Демонстрация компонента AuctionCard</h1>

      <h2>Активный аукцион (Вы лидируете)</h2>
      <AuctionCard {...activeAuction} onPrimaryAction={() => alert('Изменить ставку')} />

      <h2>Завершённый аукцион (Вы победитель)</h2>
      <AuctionCard {...finishedAuction} onPrimaryAction={() => alert('Смотреть ставки')} />

      <h2>Новый аукцион (Без ставки)</h2>
      <AuctionCard {...newAuction} onPrimaryAction={() => alert('Сделать ставку')} />
    </div>
  );
}