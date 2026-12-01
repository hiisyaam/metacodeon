import {
  IconBuildingStore,
  IconDownload,
  IconPlus,
  IconPrinter,
  IconTruck,
  IconTruckDelivery,
  IconX,
} from '@tabler/icons-react';

import { Stagger } from '@/components/motion/Stagger';
import { Kpi } from '@/components/patterns/Kpi';
import { ListPage } from '@/components/patterns/ListPage';
import { Avatar, Button, Chip, type Column, Status } from '@/components/ui';
import { type Order, orderNo, orders, orderSummary, shipping, world } from '@/data/demo';
import { PAYMENT_LABEL } from '@/data/demo/payment-vocab';
import { useGo } from '@/hooks/useGo';
import { fmtDateTime, fmtMoney, fmtNumber } from '@/lib/format';
import { toast } from '@/lib/toast';

const CHANNEL: Record<Order['channel'], string> = {
  online: 'Online',
  instagram: 'Instagram',
  pos: 'Studio',
};
const PACK = shipping.stages.find((s) => s.id === 'pack')?.label ?? 'Paid';

const COLUMNS: Column<Order>[] = [
  { key: 'id', header: 'Order', kind: 'id', sort: 'id', cell: (o) => orderNo(o.id) },
  {
    key: 'customer',
    header: 'Customer',
    kind: 'strong',
    sort: 'customer',
    cell: (o) => (
      <span className="tg-table__who">
        <Avatar name={o.customer} size="sm" />
        {o.customer}
      </span>
    ),
  },
  { key: 'placed', header: 'Placed', sort: 'placed', cell: (o) => fmtDateTime(o.placed) },
  { key: 'items', header: 'Items', kind: 'num', sort: 'items' },
  {
    key: 'total',
    header: 'Total',
    kind: 'num',
    sort: 'total',
    cell: (o) => <b>{fmtMoney(o.total)}</b>,
  },
  { key: 'payment', header: 'Payment', cell: (o) => PAYMENT_LABEL[o.payment] },
  {
    key: 'channel',
    header: 'Channel',
    cell: (o) => (
      <Chip tone="neutral" size="sm">
        {CHANNEL[o.channel]}
      </Chip>
    ),
  },
  {
    key: 'status',
    header: 'Status',
    sort: 'status',
    cell: (o) => <Status value={o.status} size="sm" />,
  },
];

export default function OrdersList(): React.JSX.Element {
  const go = useGo();
  const pending = orders.filter((o) => o.status === 'pending').length;
  const refunded = orders.filter((o) => o.status === 'refunded').length;
  return (
    <ListPage<Order>
      title="Orders"
      subtitle={`${fmtNumber(world.today_stats.ordersToday)} placed today. Paid orders go to the shipping app to be packed.`}
      actions={
        <>
          <Button
            icon={IconDownload}
            onClick={() => toast({ text: 'Orders export started.', tone: 'good' })}
          >
            Export
          </Button>
          <Button variant="accent" icon={IconPlus} to="orders/drafts">
            New order
          </Button>
        </>
      }
      lead={
        <Stagger className="tg-bento">
          <Kpi
            label={PACK}
            value={orderSummary.toPack}
            tone="butter"
            foot="Paid, not yet shipped"
          />
          <Kpi
            label="Today"
            value={orderSummary.today}
            delta={orderSummary.deltaPct}
            foot="Orders placed since midnight"
          />
          <Kpi
            label="Awaiting payment"
            value={pending}
            tone={pending > 0 ? 'coral' : 'bone'}
            foot="Authorized, not captured"
          />
          <Kpi label="Refunded" value={refunded} foot="In the last 30 days" />
        </Stagger>
      }
      columns={COLUMNS}
      rows={orders}
      rowKey={(o) => String(o.id)}
      searchKeys={['customer', 'id']}
      searchPlaceholder="Search orders or customers"
      filters={[
        {
          id: 'channel',
          label: 'Channel',
          icon: IconBuildingStore,
          options: (Object.keys(CHANNEL) as Order['channel'][]).map((c) => ({
            value: c,
            label: CHANNEL[c],
          })),
          get: (o) => o.channel,
        },
        {
          id: 'carrier',
          label: 'Carrier',
          icon: IconTruckDelivery,
          options: [...new Set(orders.map((o) => o.carrier))].map((c) => ({ value: c, label: c })),
          get: (o) => o.carrier,
        },
      ]}
      tabs={[
        { id: 'all', label: 'All' },
        { id: 'paid', label: PACK, filter: (o) => o.status === 'paid' },
        { id: 'pending', label: 'Pending', filter: (o) => o.status === 'pending' },
        { id: 'shipped', label: 'Shipped', filter: (o) => o.status === 'shipped' },
        { id: 'delivered', label: 'Delivered', filter: (o) => o.status === 'delivered' },
        {
          id: 'refunded',
          label: 'Refunded',
          filter: (o) => o.status === 'refunded' || o.status === 'cancelled',
        },
      ]}
      bulkActions={[
        { label: 'Print labels', icon: IconPrinter },
        { label: 'Mark shipped', icon: IconTruck },
        { label: 'Cancel', icon: IconX, danger: true },
      ]}
      onRowClick={() => go('orders/order-detail')}
      caption="All orders"
    />
  );
}
