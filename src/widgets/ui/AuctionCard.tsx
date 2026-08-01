import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Divider,
  Box,
  Stack
} from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';

// Типы для пропсов компонента
type AuctionType = 'Request' | 'Up' | 'Down' | 'FixPrice' | 'Unknown';
type AuctionStatus = 'Planning' | 'Auction' | 'DeterminateWinner' | 'WaitDeal' | 'InProgress' | 'Finished' | 'Stopped' | 'Canceled' | 'Unknown';
type TradingStatus = 'NotParticipating' | 'Leading' | 'Losing' | 'Winner' | 'Confirmed' | 'OnPending' | 'ChoosingWinner' | 'Accepted' | 'Unknown';

interface AuctionCardProps {
  /** Номер заявки */
  id: number;
  /** Тип аукциона */
  type: AuctionType;
  /** Статус аукциона */
  status: AuctionStatus;
  /** Торговый статус пользователя */
  tradingStatus: TradingStatus;
  /** Маршрут погрузка → выгрузка */
  route: {
    loadCity: string;
    unloadCity: string;
    loadDate: string;
    unloadDate: string;
  };
  /** Данные о грузе */
  cargo: {
    name: string;
    weight: number;
    volume: number;
    bodyType: string;
  };
  /** Ценовая информация */
  price: {
    current: number;
    pricePerKm?: number;
    step: number;
  };
  /** Флаг наличия ставки пользователя */
  hasUserBet: boolean;
  /** Флаг возможности сделать ставку */
  canMakeBet: boolean;
  /** Callback для основного действия */
  onPrimaryAction?: () => void;
  /** Дополнительный класс для стилизации */
  className?: string;
  /** Дополнительные стили */
  sx?: SxProps<Theme>;
}

/**
 * Карточка аукциона
 */
export default function AuctionCard({
  id,
  type,
  status,
  tradingStatus,
  route,
  cargo,
  price,
  hasUserBet,
  canMakeBet,
  onPrimaryAction,
  className
}: AuctionCardProps) {
  // Определение текста для основного действия
  const getPrimaryActionText = () => {
    if (!canMakeBet) {
      return tradingStatus === 'Winner' || tradingStatus === 'Confirmed' || status === 'Finished'
        ? 'Смотреть ставки'
        : undefined;
    }

    if (hasUserBet) {
      return 'Изменить ставку';
    }

    return 'Сделать ставку';
  };

  // Определение цвета для чипа статуса аукциона
  const getStatusChipColor = () => {
    switch (status) {
      case 'Auction': return 'primary';
      case 'Planning': return 'info';
      case 'Finished':
      case 'Stopped':
      case 'Canceled': return 'default';
      case 'DeterminateWinner':
      case 'WaitDeal':
      case 'InProgress': return 'warning';
      default: return 'default';
    }
  };

  // Определение цвета для чипа торгового статуса
  const getTradingStatusChipColor = () => {
    switch (tradingStatus) {
      case 'Leading': return 'success';
      case 'Winner':
      case 'Confirmed': return 'success';
      case 'Losing': return 'error';
      case 'NotParticipating': return 'default';
      default: return 'info';
    }
  };

  const primaryActionText = getPrimaryActionText();
  const isActionDisabled = !primaryActionText || !canMakeBet;

  return (
    <Card className={className}>
      <CardContent>
        {/* Заголовок с номером и типом аукциона */}
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" component="div">
            Заявка #{id}
          </Typography>
          <Chip
            label={type}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Stack>

        {/* Статусы аукциона и пользователя */}
        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
          <Chip
            label={`Статус: ${status}`}
            size="small"
            color={getStatusChipColor()}
          />
          <Chip
            label={`Ваш статус: ${tradingStatus}`}
            size="small"
            color={getTradingStatusChipColor()}
          />
          {hasUserBet && (
            <Chip
              label="Ваша ставка есть"
              size="small"
              color="success"
              variant="outlined"
            />
          )}
        </Stack>

        <Divider sx={{ my: 1 }} />

        {/* Маршрут и даты */}
        <Box mb={2}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Маршрут
          </Typography>
          <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="body1" sx={{ fontWeight: 'medium' }}>
              {route.loadCity} → {route.unloadCity}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', mt: 1 }}>
            <Typography variant="caption" color="text.secondary">
              Погрузка: {new Date(route.loadDate).toLocaleString()}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Разгрузка: {new Date(route.unloadDate).toLocaleString()}
            </Typography>
          </Stack>
        </Box>

        <Divider sx={{ my: 1 }} />

        {/* Информация о грузе */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Груз
          </Typography>
          <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', width: '100%' }}>
            <Box>
              <Typography variant="body2"><strong>Название:</strong> {cargo.name}</Typography>
              <Typography variant="body2"><strong>Тип кузова:</strong> {cargo.bodyType}</Typography>
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="body2"><strong>Вес:</strong> {cargo.weight} т</Typography>
              <Typography variant="body2"><strong>Объём:</strong> {cargo.volume} м³</Typography>
            </Box>
          </Stack>
        </Box>

        <Divider sx={{ my: 1 }} />

        {/* Ценовая информация */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Цена
          </Typography>
          <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                {price.current.toLocaleString()} ₽
              </Typography>
              {price.pricePerKm && (
                <Typography variant="body2" color="text.secondary">
                  {price.pricePerKm.toLocaleString()} ₽/км
                </Typography>
              )}
            </Box>
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="body2" color="text.secondary">
                Шаг ставки:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                {price.step.toLocaleString()} ₽
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Основное действие */}
        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={onPrimaryAction}
          disabled={isActionDisabled}
        >
          {primaryActionText || 'Действие недоступно'}
        </Button>
      </CardContent>
    </Card>
  );
}