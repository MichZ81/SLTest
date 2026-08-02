/**
 * Локализация статусов аукциона
 */
export const auctionStatusLocales: Record<string, string> = {
  'Planning': 'Планирование',
  'Auction': 'Аукцион',
  'DeterminateWinner': 'Определение победителя',
  'WaitDeal': 'Ожидание сделки',
  'InProgress': 'В процессе',
  'Finished': 'Завершен',
  'Stopped': 'Остановлен',
  'Canceled': 'Отменен',
  'Unknown': 'Неизвестно'
};

/**
 * Локализация торговых статусов
 */
export const tradingStatusLocales: Record<string, string> = {
  'NotParticipating': 'Не участвуете',
  'Leading': 'Лидируете',
  'Losing': 'Проигрываете',
  'Winner': 'Победитель',
  'Confirmed': 'Подтверждено',
  'OnPending': 'В ожидании',
  'ChoosingWinner': 'Выбор победителя',
  'Accepted': 'Принято',
  'Unknown': 'Неизвестно'
};

/**
 * Локализация типов аукциона
 */
export const auctionTypeLocales: Record<string, string> = {
  'Request': 'Запрос',
  'Up': 'Вверх',
  'Down': 'Вниз',
  'FixPrice': 'Фикс. цена',
  'Unknown': 'Неизвестно'
};