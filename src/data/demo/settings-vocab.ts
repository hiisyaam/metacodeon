/*
 * Interface copy for the settings screens: what each permission scope means
 * and which notifications the shop can send. Labels live here, not in a demo
 * JSON file, so a page may print them without repeating owned data.
 */
export interface Scope {
  id: string;
  label: string;
  detail: string;
}

export const SCOPES: Scope[] = [
  { id: 'orders', label: 'Orders', detail: 'Open, edit, refund and cancel orders' },
  { id: 'products', label: 'Products', detail: 'The catalog, stock levels and prices' },
  { id: 'customers', label: 'Customers', detail: 'Profiles, segments and conversations' },
  { id: 'campaigns', label: 'Marketing', detail: 'Campaigns, discounts and the socials' },
  { id: 'content', label: 'Content', detail: 'Pages, the journal and the media library' },
  { id: 'payments', label: 'Payments', detail: 'Balance, payouts, invoices and disputes' },
  { id: 'settings', label: 'Settings', detail: 'Store details, taxes, shipping and apps' },
  { id: 'team', label: 'Team', detail: 'Invite people and change what they can do' },
];

export function scopeLabel(id: string): string {
  return SCOPES.find((s) => s.id === id)?.label ?? id;
}

export interface NotificationRow {
  id: string;
  group: string;
  label: string;
  detail: string;
  email: boolean;
  push: boolean;
  sms: boolean;
}

export const NOTIFICATION_GROUPS = ['Orders', 'Stock', 'Customers', 'Money', 'The team'];

export const NOTIFICATIONS: NotificationRow[] = [
  {
    id: 'nf-order',
    group: 'Orders',
    label: 'A new order comes in',
    detail: 'One message an order, or a digest when it gets busy.',
    email: true,
    push: true,
    sms: false,
  },
  {
    id: 'nf-pack',
    group: 'Orders',
    label: 'Orders are waiting to be packed',
    detail: 'A nudge at ten and again at three.',
    email: false,
    push: true,
    sms: false,
  },
  {
    id: 'nf-return',
    group: 'Orders',
    label: 'Someone asks to return something',
    detail: 'Goes to whoever handles support.',
    email: true,
    push: false,
    sms: false,
  },
  {
    id: 'nf-low',
    group: 'Stock',
    label: 'A product runs low',
    detail: 'Uses the low stock level from the product settings.',
    email: true,
    push: true,
    sms: false,
  },
  {
    id: 'nf-out',
    group: 'Stock',
    label: 'A product sells out',
    detail: 'Immediately, so it can be hidden or backordered.',
    email: true,
    push: true,
    sms: true,
  },
  {
    id: 'nf-restock',
    group: 'Stock',
    label: 'An inbound shipment arrives',
    detail: 'When the warehouse marks it received.',
    email: false,
    push: true,
    sms: false,
  },
  {
    id: 'nf-message',
    group: 'Customers',
    label: 'A customer writes in',
    detail: 'Email, chat and the Instagram inbox.',
    email: true,
    push: true,
    sms: false,
  },
  {
    id: 'nf-review',
    group: 'Customers',
    label: 'A review needs a reply',
    detail: 'Anything under four stars, straight away.',
    email: true,
    push: false,
    sms: false,
  },
  {
    id: 'nf-vip',
    group: 'Customers',
    label: 'A regular places an order',
    detail: 'So the parcel can be packed by hand.',
    email: false,
    push: true,
    sms: false,
  },
  {
    id: 'nf-payout',
    group: 'Money',
    label: 'A payout is on the way',
    detail: 'When the bank confirms the transfer.',
    email: true,
    push: false,
    sms: false,
  },
  {
    id: 'nf-dispute',
    group: 'Money',
    label: 'A payment is disputed',
    detail: 'Always, to everyone who can answer it.',
    email: true,
    push: true,
    sms: true,
  },
  {
    id: 'nf-invoice',
    group: 'Money',
    label: 'An invoice goes past its due date',
    detail: 'On the morning after the due date.',
    email: true,
    push: false,
    sms: false,
  },
  {
    id: 'nf-invite',
    group: 'The team',
    label: 'Somebody joins or leaves',
    detail: 'Sent to the owner only.',
    email: true,
    push: false,
    sms: false,
  },
  {
    id: 'nf-digest',
    group: 'The team',
    label: 'The morning digest',
    detail: 'Yesterday in one message, at eight.',
    email: true,
    push: false,
    sms: false,
  },
];
