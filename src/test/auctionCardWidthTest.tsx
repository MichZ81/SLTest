import React from 'react';
import { Box, Typography } from '@mui/material';
import AuctionsTable from '../widgets/ui/AuctionsTable';
import type { AuctionCardProps } from '../widgets/model';

/**
 * Test component to verify auction card width behavior
 */
export default function AuctionCardWidthTest() {
  // Create mock auction data
  const mockAuctions: AuctionCardProps[] = [
    {
      id: 1,
      type: 'Down',
      status: 'Auction',
      tradingStatus: 'Leading',
      route: {
        loadCity: 'Москва',
        unloadCity: 'Санкт-Петербург',
        loadDate: '2024-01-01T00:00:00.000Z',
        unloadDate: '2024-01-02T00:00:00.000Z',
      },
      cargo: {
        name: 'Тестовый груз',
        weight: 10,
        volume: 20,
        bodyType: 'Тент',
      },
      price: {
        current: 50000,
        pricePerKm: 100,
        step: 1000,
      },
      hasUserBet: true,
      canMakeBet: true,
      onPrimaryAction: () => console.log('Action clicked'),
    },
    {
      id: 2,
      type: 'Up',
      status: 'Planning',
      tradingStatus: 'NotParticipating',
      route: {
        loadCity: 'Екатеринбург',
        unloadCity: 'Казань',
        loadDate: '2024-01-01T00:00:00.000Z',
        unloadDate: '2024-01-02T00:00:00.000Z',
      },
      cargo: {
        name: 'Другой груз',
        weight: 15,
        volume: 25,
        bodyType: 'Рефрижератор',
      },
      price: {
        current: 75000,
        pricePerKm: 150,
        step: 1500,
      },
      hasUserBet: false,
      canMakeBet: true,
      onPrimaryAction: () => console.log('Action clicked'),
    },
    {
      id: 3,
      type: 'FixPrice',
      status: 'Auction',
      tradingStatus: 'Losing',
      route: {
        loadCity: 'Новосибирск',
        unloadCity: 'Краснодар',
        loadDate: '2024-01-01T00:00:00.000Z',
        unloadDate: '2024-01-02T00:00:00.000Z',
      },
      cargo: {
        name: 'Третий груз',
        weight: 8,
        volume: 15,
        bodyType: 'Борт',
      },
      price: {
        current: 60000,
        pricePerKm: 120,
        step: 1200,
      },
      hasUserBet: true,
      canMakeBet: true,
      onPrimaryAction: () => console.log('Action clicked'),
    },
  ];

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Тест ширины карточек аукционов
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        На экранах шире 1199px карточки должны занимать больше места (xl: 3 вместо lg: 4)
      </Typography>

      <Box sx={{
        backgroundColor: '#f5f5f5',
        p: 2,
        borderRadius: '8px',
        mb: 4
      }}>
        <Typography variant="subtitle1" gutterBottom>
          Текущее разрешение экрана: {typeof window !== 'undefined' ? window.innerWidth : 'N/A'}px
        </Typography>
        <Typography variant="subtitle1">
          Ожидаемое поведение:
          {typeof window !== 'undefined' && window.innerWidth > 1199
            ? ' Карточки должны быть шире (xl breakpoint)'
            : ' Карточки стандартной ширины'}
        </Typography>
      </Box>

      <AuctionsTable
        auctions={mockAuctions}
        page={1}
        sx={{ backgroundColor: '#ffffff', borderRadius: '8px', p: 2 }}
      />
    </Box>
  );
}