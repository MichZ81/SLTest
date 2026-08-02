import React from 'react';
import {
  Box,
  Typography,
  Pagination,
  CircularProgress,
  Alert,
  Grid
} from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import AuctionCard from '../AuctionCard';
import type { AuctionCardProps } from '../../model';

/**
 * Интерфейс пропсов для компонента таблицы аукционов
 * @prop auctions - Список аукционов для отображения
 * @prop page - Текущая страница
 * @prop totalPages - Общее количество страниц
 * @prop onPageChange - Коллбек для изменения страницы
 * @prop loading - Флаг загрузки
 * @prop error - Ошибка загрузки
 * @prop sx - Дополнительные стили
 */
export interface AuctionsTableProps {
  auctions: AuctionCardProps[];
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  loading?: boolean;
  error?: Error | null;
  sx?: SxProps<Theme>;
}

/**
 * Список аукционов в виде карточек
 * Использует AuctionCard для отображения каждого аукциона
 */
export default function AuctionsTable({
  auctions,
  page = 1,
  totalPages = 1,
  onPageChange,
  loading = false,
  error = null,
  sx = {}
}: AuctionsTableProps) {
  // Обработка состояния загрузки
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4, ...sx }}>
        <CircularProgress />
      </Box>
    );
  }

  // Обработка ошибки
  if (error) {
    return (
      <Box sx={{ p: 4, ...sx }}>
        <Alert severity="error">Ошибка загрузки аукционов: {error.message}</Alert>
      </Box>
    );
  }

  // Если нет аукционов
  if (auctions.length === 0) {
    return (
      <Box sx={{ p: 4, textAlign: 'center', ...sx }}>
        <Typography variant="h6" color="text.secondary">
          Аукционы не найдены
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ ...sx }}>
      {/* Сетка карточек аукционов */}
      <Grid container spacing={2}>
        {auctions.map((auction) => (
          <Grid key={auction.id} size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
            <AuctionCard
              {...auction}
              sx={{ height: '100%', minHeight: '600px' }}
            />
          </Grid>
        ))}
      </Grid>

      {/* Пагинация */}
      {totalPages > 1 && onPageChange && (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, value) => onPageChange(value)}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}