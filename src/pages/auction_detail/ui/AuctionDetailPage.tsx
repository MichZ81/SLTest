import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import type React from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { auctionStatusLocales, auctionTypeLocales, tradingStatusLocales } from '../../../widgets/auction_card';
import { useAuctionDetailQuery } from '../api/react-query';
import type { AuctionDetail, AuctionRoutePoint } from '../model';

const emptyValue = 'Н/Д';

function formatDate(value?: string | null) {
  return value ? new Date(value).toLocaleString() : emptyValue;
}

function formatMoney(value?: number | null, currency = 'RUB') {
  return typeof value === 'number' ? `${value.toLocaleString()} ${currency}` : emptyValue;
}

function formatBoolean(value?: boolean | null) {
  if (value === true) {
    return 'Да';
  }

  if (value === false) {
    return 'Нет';
  }

  return emptyValue;
}

function Field({ label, value }: { label: string; value?: React.ReactNode }) {
  return (
    <TableRow>
      <TableCell component="th" scope="row" sx={{ width: '40%', color: 'text.secondary' }}>
        {label}
      </TableCell>
      <TableCell>{value ?? emptyValue}</TableCell>
    </TableRow>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        {children}
      </CardContent>
    </Card>
  );
}

function getRoutePoints(auction: AuctionDetail): AuctionRoutePoint[] {
  if (auction.routes?.length) {
    return auction.routes;
  }

  return [
    {
      row_num: 1,
      op_type: 'Loading',
      start_date: auction.route.load.date,
      location: {
        city_name: auction.route.load.city,
        loading_address: auction.route.load.address,
        city_gc_id: auction.route.load.city_gc_id
      }
    },
    {
      row_num: 2,
      op_type: 'Unloading',
      start_date: auction.route.unload.date,
      location: {
        city_name: auction.route.unload.city,
        loading_address: auction.route.unload.address,
        city_gc_id: auction.route.unload.city_gc_id
      }
    }
  ];
}

function getOperationName(opType?: string) {
  const names: Record<string, string> = {
    Loading: 'Погрузка',
    Unloading: 'Разгрузка',
    Unknown: 'Неизвестно'
  };

  return opType ? names[opType] || opType : emptyValue;
}

export function AuctionDetailPage() {
  const { auctionUuid } = useParams({ from: '/auctions/$auctionUuid' });
  const navigate = useNavigate();

  const { data, isLoading, error } = useAuctionDetailQuery({ auctionUuid });

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="error">Ошибка загрузки детальной информации: {error.message}</Alert>
        <Button variant="contained" onClick={() => navigate({ to: '/' })} sx={{ mt: 2 }}>
          Вернуться к списку аукционов
        </Button>
      </Box>
    );
  }

  if (!data?.data) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          Информация об аукционе не найдена
        </Typography>
        <Button variant="contained" onClick={() => navigate({ to: '/' })} sx={{ mt: 2 }}>
          Вернуться к списку аукционов
        </Button>
      </Box>
    );
  }

  const auction = data.data;
  const trading = auction.trading;
  const price = trading.price;
  const currency = auction.payment.currency_code || 'RUB';
  const routePoints = getRoutePoints(auction);
  const hideContacts = Boolean(trading.hide_points_address_and_contacts);
  const hidePrice = Boolean(trading.no_view_cargo_price);
  const hideBetsHistory = Boolean(trading.hide_bets_history || auction.hide_bets_history);

  return (
    <Box sx={{ p: 3 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', sm: 'flex-start' },
          mb: 3
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography variant="h4" component="h1">
            Аукцион {auction.main.cargo_num}
          </Typography>
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{ mt: 1, flexWrap: 'wrap' }}
          >
            <Chip label={auctionTypeLocales[auction.main.auc_type] || auction.main.auc_type} color="primary" />
            <Chip label={auctionStatusLocales[trading.status || 'Unknown'] || trading.status} color="success" />
            <Chip label={tradingStatusLocales[trading.status_mobile || 'Unknown'] || trading.status_mobile} color="info" />
          </Stack>
        </Box>
        <Button
          variant="outlined"
          onClick={() => navigate({ to: '/' })}
          sx={{
            alignSelf: { xs: 'stretch', sm: 'flex-start' },
            whiteSpace: 'nowrap'
          }}
        >
          К списку
        </Button>
      </Stack>

      <Section title="Основные данные">
        <TableContainer>
          <Table size="small">
            <TableBody>
              <Field label="ID" value={auction.main.id} />
              <Field label="Номер заявки" value={auction.main.cargo_num} />
              <Field label="Дата груза" value={formatDate(auction.main.cargo_date)} />
              <Field label="Order UID" value={auction.main.order_uid} />
              <Field label="Дата создания" value={formatDate(auction.main.created_at)} />
              <Field label="Сборный груз" value={formatBoolean(auction.main.is_assembly)} />
              <Field label="Цена за км" value={formatMoney(auction.main.price_per_km, currency)} />
            </TableBody>
          </Table>
        </TableContainer>
      </Section>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Section title="Организатор">
            {auction.organizer.is_hide_organization ? (
              <Alert severity="info">Организатор скрыт настройками DTO.</Alert>
            ) : (
              <TableContainer>
                <Table size="small">
                  <TableBody>
                    <Field label="Название" value={auction.organizer.organization_name || auction.organizer.name} />
                    <Field label="Полное название" value={auction.organizer.full_name} />
                    <Field label="ИНН" value={auction.organizer.organization_inn || auction.organizer.inn} />
                    <Field label="КПП" value={auction.organizer.organization_kpp} />
                    <Field label="Код подписчика" value={auction.organizer.subscriber_code} />
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Section>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Section title="Контакты">
            {hideContacts ? (
              <Alert severity="info">Контакты и адреса точек скрыты ограничением hide_points_address_and_contacts.</Alert>
            ) : auction.contacts?.length ? (
              <TableContainer>
                <Table size="small">
                  <TableBody>
                    {auction.contacts.map((contact, index) => (
                      <TableRow key={contact.uid || index}>
                        <TableCell>{contact.name || emptyValue}</TableCell>
                        <TableCell>{contact.phone || contact.work_phone || emptyValue}</TableCell>
                        <TableCell>{contact.email || emptyValue}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Typography color="text.secondary">Контакты не переданы в ответе.</Typography>
            )}
          </Section>
        </Grid>
      </Grid>

      <Section title="Маршрут">
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Операция</TableCell>
                <TableCell>Город</TableCell>
                <TableCell>Адрес</TableCell>
                <TableCell>Дата начала</TableCell>
                <TableCell>Дата окончания</TableCell>
                <TableCell>Контакт</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {routePoints.map((point, index) => (
                <TableRow key={`${point.row_num || index}-${point.op_type || 'point'}`}>
                  <TableCell>{point.row_num || index + 1}</TableCell>
                  <TableCell>{getOperationName(point.op_type)}</TableCell>
                  <TableCell>{point.location?.city_full_name || point.location?.city_name || emptyValue}</TableCell>
                  <TableCell>{hideContacts ? 'Скрыто' : point.location?.loading_address || emptyValue}</TableCell>
                  <TableCell>{formatDate(point.start_date)}</TableCell>
                  <TableCell>{formatDate(point.end_date)}</TableCell>
                  <TableCell>{hideContacts ? 'Скрыто' : [point.contact?.name, point.contact?.phone].filter(Boolean).join(', ') || emptyValue}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Section>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Section title="Груз">
            <TableContainer>
              <Table size="small">
                <TableBody>
                  <Field label="Название" value={auction.cargo.name} />
                  <Field label="Вес" value={auction.cargo.weight != null ? `${auction.cargo.weight} т` : emptyValue} />
                  <Field label="Объём" value={auction.cargo.volume != null ? `${auction.cargo.volume} м³` : emptyValue} />
                  <Field label="Тип кузова" value={auction.cargo.body_type} />
                  <Field label="Количество машин" value={auction.cargo.truck_count} />
                  <Field label="Международная перевозка" value={formatBoolean(auction.cargo.is_international)} />
                  <Field label="Контейнер" value={formatBoolean(auction.cargo.containered)} />
                  <Field label="Температура" value={auction.cargo.temp_from != null || auction.cargo.temp_to != null ? `${auction.cargo.temp_from ?? emptyValue}…${auction.cargo.temp_to ?? emptyValue} °C` : emptyValue} />
                  <Field label="ADR" value={auction.cargo.adr ?? emptyValue} />
                  <Field label="Документы" value={auction.cargo.docs ? Object.entries(auction.cargo.docs).filter(([, enabled]) => enabled).map(([name]) => name.toUpperCase()).join(', ') || 'Не требуются' : emptyValue} />
                </TableBody>
              </Table>
            </TableContainer>
          </Section>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Section title="Требования к ТС">
            <TableContainer>
              <Table size="small">
                <TableBody>
                  <Field label="Тип" value={auction.cargo.car?.type} />
                  <Field label="Грузоподъёмность" value={auction.cargo.car?.weight != null ? `${auction.cargo.car.weight} т` : emptyValue} />
                  <Field label="Объём" value={auction.cargo.car?.volume != null ? `${auction.cargo.car.volume} м³` : emptyValue} />
                  <Field label="Ширина" value={auction.cargo.car?.width != null ? `${auction.cargo.car.width} м` : emptyValue} />
                  <Field label="Длина" value={auction.cargo.car?.length != null ? `${auction.cargo.car.length} м` : emptyValue} />
                  <Field label="Высота" value={auction.cargo.car?.height != null ? `${auction.cargo.car.height} м` : emptyValue} />
                  <Field label="Коники" value={auction.cargo.conics ?? emptyValue} />
                  <Field label="Ремни" value={auction.cargo.belts ?? emptyValue} />
                  <Field label="Пневмоход" value={formatBoolean(auction.cargo.air_pass)} />
                  <Field label="Низкорамник" value={formatBoolean(auction.cargo.low_loader)} />
                </TableBody>
              </Table>
            </TableContainer>
          </Section>
        </Grid>
      </Grid>

      <Section title="Условия оплаты">
        <TableContainer>
          <Table size="small">
            <TableBody>
              <Field label="Форма оплаты" value={auction.payment.form} />
              <Field label="Валюта" value={currency} />
              <Field label="Грузоотправитель" value={auction.payment.consignor} />
              <Field label="Грузополучатель" value={auction.payment.consignee} />
            </TableBody>
          </Table>
        </TableContainer>
      </Section>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Section title="Параметры торгов">
            <TableContainer>
              <Table size="small">
                <TableBody>
                  <Field label="Статус" value={auctionStatusLocales[trading.status || 'Unknown'] || trading.status} />
                  <Field label="Ваш статус" value={tradingStatusLocales[trading.status_mobile || 'Unknown'] || trading.status_mobile} />
                  <Field label="Начало" value={formatDate(trading.start_time)} />
                  <Field label="Окончание" value={formatDate(trading.stop_time)} />
                  <Field label="Единица ставки" value={trading.bid_measurement_type} />
                  <Field label="Встречные ставки" value={formatBoolean(trading.allow_counter_bets)} />
                  <Field label="Аккредитация" value={formatBoolean(trading.is_accredited)} />
                  <Field label="Доступен" value={formatBoolean(trading.is_available)} />
                </TableBody>
              </Table>
            </TableContainer>
          </Section>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Section title="Цена и ставка">
            {hidePrice ? (
              <Alert severity="info">Цена груза скрыта ограничением no_view_cargo_price.</Alert>
            ) : (
              <TableContainer>
                <Table size="small">
                  <TableBody>
                    <Field label="Стартовая цена" value={formatMoney(price?.start, currency)} />
                    <Field label="Текущая цена" value={formatMoney(price?.current, currency)} />
                    <Field label="Доступная цена" value={formatMoney(price?.available, currency)} />
                    <Field label="Минимум" value={formatMoney(price?.min, currency)} />
                    <Field label="Максимум" value={formatMoney(price?.max, currency)} />
                    <Field label="Шаг" value={formatMoney(price?.step ?? price?.current_no_vat, currency)} />
                    <Field label="Цена за км" value={formatMoney(price?.price_per_km ?? auction.main.price_per_km, currency)} />
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Section>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Section title="Состояние своей ставки">
            <TableContainer>
              <Table size="small">
                <TableBody>
                  <Field label="Есть ставка" value={formatBoolean(trading.your?.bet)} />
                  <Field label="Последняя ставка" value={formatMoney(trading.your?.last_bet, currency)} />
                  <Field label="Последняя ставка с НДС" value={formatMoney(trading.your?.last_bet_with_vat, currency)} />
                  <Field label="Побеждает" value={formatBoolean(trading.your?.win)} />
                  <Field label="Последняя ставка с НДС" value={formatBoolean(trading.is_last_bet_with_vat)} />
                </TableBody>
              </Table>
            </TableContainer>
          </Section>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Section title="Ограничения DTO">
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
              <Chip label={`can_set_bet: ${formatBoolean(trading.can_set_bet)}`} color={trading.can_set_bet ? 'success' : 'default'} />
              <Chip label={`hide_bets_history: ${formatBoolean(hideBetsHistory)}`} color={hideBetsHistory ? 'warning' : 'default'} />
              <Chip label={`hide_points_address_and_contacts: ${formatBoolean(trading.hide_points_address_and_contacts)}`} color={trading.hide_points_address_and_contacts ? 'warning' : 'default'} />
              <Chip label={`no_view_cargo_price: ${formatBoolean(trading.no_view_cargo_price)}`} color={trading.no_view_cargo_price ? 'warning' : 'default'} />
            </Stack>
          </Section>
        </Grid>
      </Grid>

      <Card>
        <CardContent>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{ alignItems: { xs: 'stretch', sm: 'center' } }}
          >
            <Button
              variant="contained"
              color="primary"
              disabled={!trading.can_set_bet}
              fullWidth={false}
            >
              Сделать ставку
            </Button>
            <Button variant="outlined" onClick={() => navigate({ to: '/' })}>
              Вернуться к списку
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
