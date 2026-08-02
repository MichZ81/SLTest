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
import type { AuctionCardProps, StatusColor, TradingColor } from '../../model';
import { auctionStatusLocales, tradingStatusLocales, auctionTypeLocales } from '../../config/locales';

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
  onMouseEnter,
  sx,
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

  // Объект для определения цвета чипа статуса аукциона
  const statusChipColors: Record<string, StatusColor> = {
    'Auction': 'primary',
    'Planning': 'info',
    'Finished': 'default',
    'Stopped': 'default',
    'Canceled': 'default',
    'DeterminateWinner': 'warning',
    'WaitDeal': 'warning',
    'InProgress': 'warning',
    'Unknown': 'default'
  };

  // Определение цвета для чипа торгового статуса
  const getTradingStatusChipColor: Record<string, TradingColor> = {
      'Leading': 'success',
      'Winner': 'success',
      'Confirmed': 'success',
      'Losing': 'error',
      'NotParticipating': 'default'
  };

  const primaryActionText = getPrimaryActionText();
  const isActionDisabled = !primaryActionText || !canMakeBet;

  return (
      <Card
        className={className}
        onClick={onPrimaryAction}
        onMouseEnter={onMouseEnter}
        sx={{
          borderRadius: '4px',
          height: '100%',
          cursor: onPrimaryAction ? 'pointer' : 'default',
          ...sx
        }}
      >
        <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
        {/* Заголовок с номером и типом аукциона */}
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" component="div">
            Заявка #{id}
          </Typography>
           <Chip
             label={auctionTypeLocales[type] || type}
             size="small"
             color="primary"
             variant="outlined"
           />
        </Stack>

        {/* Статусы аукциона и пользователя */}
        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
           <Chip
             label={`Статус: ${auctionStatusLocales[status] || status}`}
             size="small"
             color={statusChipColors[status]}
           />
           <Chip
             label={`Ваш статус: ${tradingStatusLocales[tradingStatus] || tradingStatus}`}
             size="small"
             color={getTradingStatusChipColor[tradingStatus]}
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
        <Box  sx={{ mb: 2 }}>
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
        <Box>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={(event) => {
              event.stopPropagation();
              onPrimaryAction?.();
            }}
            disabled={isActionDisabled}
          >
            {primaryActionText || 'Действие недоступно'}
          </Button>
        </Box>
        </CardContent>
      </Card>
  );
}
