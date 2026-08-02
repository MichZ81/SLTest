import type { SxProps, Theme } from '@mui/material/styles';

// Типы для аукциона
export type AuctionType = 'Request' | 'Up' | 'Down' | 'FixPrice' | 'Unknown';
export type AuctionStatus = 'Planning' | 'Auction' | 'DeterminateWinner' | 'WaitDeal' | 'InProgress' | 'Finished' | 'Stopped' | 'Canceled' | 'Unknown';
export type TradingStatus = 'NotParticipating' | 'Leading' | 'Losing' | 'Winner' | 'Confirmed' | 'OnPending' | 'ChoosingWinner' | 'Accepted' | 'Unknown';

// Интерфейс пропсов компонента
export interface AuctionCardProps {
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
  /** Callback для обработки наведения мыши */
  onMouseEnter?: () => void;
  /** Дополнительный класс для стилизации */
  className?: string;
  /** Дополнительные стили */
  sx?: SxProps<Theme>;
}

export type StatusColor = 'primary' | 'info' | 'default' | 'warning' | 'success' | 'error' | 'secondary';
export type TradingColor = 'success' | 'default' | 'error' | 'info';
