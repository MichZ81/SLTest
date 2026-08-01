import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
  Pagination,
  Stack,
  CircularProgress,
  Alert
} from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import AuctionCard from '../AuctionCard';
import type { AuctionCardProps } from '../../model';

/**
 * Интерфейс пропсов для компонента таблицы аукционов
 */
export interface AuctionsTableProps {
  /** Список аукционов для отображения */
  auctions: AuctionCardProps[];
  /** Текущая страница */
  page?: number;
  /** Общее количество страниц */
  totalPages?: number;
  /** Коллбек для изменения страницы */
  onPageChange?: (page: number) => void;
  /** Флаг загрузки */
  loading?: boolean;
  /** Ошибка загрузки */
  error?: Error | null;
  /** Дополнительные стили */
  sx?: SxProps<Theme>;
}

/**
 * Таблица аукционов
 * Использует AuctionCard в качестве строки таблицы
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
      <TableContainer component={Paper} elevation={0}>
        <Table sx={{ minWidth: 650 }} aria-label="auctions table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: '10%' }}>ID</TableCell>
              <TableCell sx={{ width: '20%' }}>Маршрут</TableCell>
              <TableCell sx={{ width: '15%' }}>Груз</TableCell>
              <TableCell sx={{ width: '15%' }}>Цена</TableCell>
              <TableCell sx={{ width: '15%' }}>Статус</TableCell>
              <TableCell sx={{ width: '25%' }}>Действия</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {auctions.map((auction) => (
              <TableRow key={auction.id} hover>
                <TableCell>
                  <Typography variant="body2" color="text.primary">
                    #{auction.id}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.primary">
                    {auction.route.loadCity} → {auction.route.unloadCity}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(auction.route.loadDate).toLocaleDateString()}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.primary">
                    {auction.cargo.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {auction.cargo.weight} т, {auction.cargo.volume} м³
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.primary" sx={{ fontWeight: 'bold' }}>
                    {auction.price.current.toLocaleString()} ₽
                  </Typography>
                  {auction.price.pricePerKm && (
                    <Typography variant="caption" color="text.secondary">
                      {auction.price.pricePerKm.toLocaleString()} ₽/км
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Typography variant="caption" color="text.secondary">
                      Аукцион: {auction.status}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Ваш статус: {auction.tradingStatus}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>
                  {/* Используем AuctionCard как строку таблицы */}
                  <Box sx={{ maxWidth: 300 }}>
                    <AuctionCard
                      {...auction}
                      sx={{ boxShadow: 'none', border: 'none' }}
                    />
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Пагинация */}
      {totalPages > 1 && onPageChange && (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(event, value) => onPageChange(value)}
            color="primary"
            shape="rounded"
          />
        </Box>
      )}
    </Box>
  );
}