/*
 * Shapes of the demo world. The JSON files under data/demo/ are the single
 * source of every figure, name and date the pages show.
 */
export type ProductStatus = 'active' | 'draft' | 'archived';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  sold: number;
  status: ProductStatus;
  rating: number;
  reviews: number;
  updated: string;
  backorders: number;
  restock: string | null;
}

export type StockStatus = 'in stock' | 'low stock' | 'out of stock' | 'draft';

export type OrderStatus = 'paid' | 'pending' | 'shipped' | 'delivered' | 'refunded' | 'cancelled';

export interface OrderLine {
  productId: string;
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: number;
  customerId: string;
  customer: string;
  placed: string;
  status: OrderStatus;
  items: number;
  subtotal: number;
  shipping: number;
  total: number;
  payment: 'card' | 'paypal' | 'applepay';
  channel: 'online' | 'instagram' | 'pos';
  carrier: string;
  destination: { city: string; region: string; country: string };
  lines: OrderLine[];
}

export type Segment = 'vip' | 'returning' | 'new';

export interface Customer {
  id: string;
  name: string;
  email: string;
  city: string;
  region: string;
  country: string;
  tone: string;
  joined: string;
  segment: Segment;
  orders: number;
  spent: number;
  lastOrder: string;
  marketing: boolean;
  status: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  tone: string;
  status: 'online' | 'away' | 'offline';
  joined: string;
}

export type CampaignStatus = 'live' | 'scheduled' | 'ended' | 'draft' | 'paused';

export interface Campaign {
  id: string;
  name: string;
  type: 'sale' | 'shipping' | 'referral' | 'email' | 'social';
  status: CampaignStatus;
  start: string;
  end: string | null;
  offer: string;
  budget: number;
  spent: number;
  revenue: number;
  orders: number;
  clicks: number;
  channel: string;
  owner: string;
}

export interface Activity {
  id: string;
  userId: string;
  at: string;
  text: string;
}

export interface CalendarEvent {
  id: string;
  date: string;
  time: string;
  title: string;
  tone: 'bad' | 'warn' | 'primary' | 'good';
  kind: string;
}

export interface Report {
  id: string;
  name: string;
  type: string;
  schedule: string;
  format: string;
  owner: string;
  lastRun: string;
  status: 'scheduled' | 'manual' | 'paused';
}

export interface Draft {
  id: string;
  customerId: string;
  customer: string;
  created: string;
  createdBy: string;
  status: 'open' | 'invoiced' | 'expired';
  items: number;
  total: number;
  lines: OrderLine[];
  note: string;
}

export interface Return {
  id: string;
  orderId: number;
  customerId: string;
  customer: string;
  productId: string;
  product: string;
  qty: number;
  amount: number;
  reason: string;
  status: 'requested' | 'approved' | 'received' | 'refunded' | 'rejected';
  requested: string;
  resolution: string;
}

export interface AbandonedCheckout {
  id: string;
  name: string;
  email: string;
  customerId: string | null;
  items: number;
  total: number;
  step: 'shipping' | 'payment' | 'review';
  abandonedAt: string;
  recovery: 'unsent' | 'sent' | 'opened' | 'recovered';
  lines: OrderLine[];
}

export interface OrderExtra {
  payment: {
    method: string;
    last4: string;
    authorized: string;
    captured: string;
    gateway: string;
    fee: number;
  };
  timeline: {
    at: string;
    title: string;
    text: string;
    tone: 'good' | 'warn' | 'bad' | 'primary';
  }[];
  notes: { userId: string; at: string; text: string }[];
  tags: string[];
  shippingMethod: string;
  address: { line1: string; city: string; region: string; postal: string; country: string };
}

export interface Collection {
  id: string;
  name: string;
  type: 'manual' | 'automatic';
  products: number;
  status: 'published' | 'draft' | 'hidden';
  featured: boolean;
  updated: string;
  description: string;
}

export interface InventoryItem {
  productId: string;
  studio: number;
  warehouse: number;
  incoming: number;
  reorderPoint: number;
}

export interface GiftCard {
  id: string;
  code: string;
  recipient: string;
  email: string;
  message: string;
  initial: number;
  balance: number;
  issued: string;
  expires: string;
  status: 'active' | 'redeemed' | 'expired';
}

export interface Review {
  id: string;
  productId: string;
  product: string;
  customerId: string | null;
  customer: string;
  rating: number;
  title: string;
  text: string;
  at: string;
  status: 'pending' | 'published' | 'hidden';
  reply: string;
}

export interface ProductExtra {
  handle: string;
  description: string;
  materials: string;
  dimensions: string;
  weight: string;
  care: string;
  variants: { id: string; name: string; sku: string; price: number; stock: number }[];
  media: {
    id: string;
    label: string;
    tone: 'good' | 'accent' | 'bad' | 'primary' | 'ink' | 'neutral';
  }[];
  seo: { title: string; description: string };
  compareAt: number;
  collections: string[];
  tags: string[];
}

export interface CustomerExtra {
  phone: string;
  address: { line1: string; city: string; region: string; postal: string; country: string };
  tags: string[];
  lifetime: { aov: number; returns: number; refunded: number; sessions: number; openRate: number };
  loyalty: { tier: string; points: number; nextTier: string; toNext: number };
  topProducts: string[];
  channels: { email: boolean; sms: boolean; post: boolean };
  timeline: {
    at: string;
    title: string;
    text: string;
    tone: 'good' | 'warn' | 'bad' | 'primary';
  }[];
  notes: { userId: string; at: string; text: string }[];
}

export interface SegmentRule {
  field: string;
  op: string;
  value: string;
}

export interface CustomerSegment {
  id: string;
  name: string;
  description: string;
  type: 'dynamic' | 'static';
  members: number;
  deltaPct: number;
  revenueShare: number;
  updated: string;
  tone: string;
  rules: SegmentRule[];
}

export interface LoyaltyTier {
  id: string;
  name: string;
  min: number;
  members: number;
  tone: string;
  perks: string[];
}

export interface LoyaltyRedemption {
  id: string;
  customerId: string;
  customer: string;
  reward: string;
  points: number;
  at: string;
  status: 'redeemed' | 'pending' | 'expired';
}

export interface MessageThread {
  id: string;
  customerId: string;
  customer: string;
  subject: string;
  channel: 'email' | 'chat' | 'instagram';
  status: 'open' | 'waiting' | 'closed';
  unread: boolean;
  assigneeId: string;
  lastAt: string;
  tone: string;
  messages: {
    id: string;
    from: 'customer' | 'team';
    authorId?: string;
    at: string;
    text: string;
  }[];
}

export interface CampaignExtra {
  goal: string;
  utm: string;
  audience: { segmentId: string; name: string; size: number; opened: number; clicked: number };
  creatives: {
    id: string;
    label: string;
    subject: string;
    openRate: number;
    clickRate: number;
    tone: string;
  }[];
  days: { date: string; clicks: number; orders: number; revenue: number }[];
  channels: { label: string; orders: number; revenue: number; tone: string }[];
  topProducts: string[];
  timeline: {
    at: string;
    title: string;
    text: string;
    tone: 'good' | 'warn' | 'bad' | 'primary';
  }[];
}

export interface EmailTemplate {
  id: string;
  name: string;
  kind: 'lifecycle' | 'transactional' | 'promo' | 'winback';
  subject: string;
  sent: number;
  openRate: number;
  clickRate: number;
  updated: string;
  owner: string;
  status: 'active' | 'draft' | 'paused';
  tone: string;
}

export interface Discount {
  id: string;
  code: string;
  kind: 'percent' | 'fixed' | 'shipping' | 'bogo';
  value: number;
  applies: string;
  minimum: number;
  used: number;
  limit: number;
  revenue: number;
  starts: string;
  ends: string | null;
  customers: string;
  status: 'active' | 'scheduled' | 'expired';
  tone: string;
}

export interface SocialAccount {
  id: string;
  name: string;
  handle: string;
  followers: number;
  deltaPct: number;
  tone: string;
}

export interface SocialPost {
  id: string;
  channel: string;
  date: string;
  time: string;
  kind: 'photo' | 'carousel' | 'reel' | 'story';
  caption: string;
  asset: string;
  status: 'published' | 'scheduled' | 'draft';
  likes: number;
  comments: number;
  saves: number;
}

export interface Affiliate {
  id: string;
  name: string;
  handle: string;
  code: string;
  tier: 'gold' | 'silver' | 'bronze';
  clicks: number;
  orders: number;
  revenue: number;
  commission: number;
  rate: number;
  joined: string;
  lastPayout: string | null;
  status: 'active' | 'paused' | 'pending';
  tone: string;
}

export interface Transaction {
  id: string;
  kind: 'charge' | 'refund' | 'chargeback';
  orderId: number;
  customerId: string;
  customer: string;
  method: 'card' | 'paypal' | 'applepay';
  last4: string;
  gross: number;
  fee: number;
  net: number;
  at: string;
  status: string;
}

export interface Payout {
  id: string;
  initiated: string;
  arrival: string;
  amount: number;
  count: number;
  fees: number;
  status: 'pending' | 'processing' | 'paid';
  bank: string;
}

export interface Dispute {
  id: string;
  orderId: number;
  customerId: string;
  customer: string;
  amount: number;
  method: string;
  reason: 'undelivered' | 'unauthorized' | 'duplicate' | 'quality';
  status: 'open' | 'won' | 'lost';
  opened: string;
  respondBy: string;
  evidence: 'none' | 'partial' | 'sent';
}

export interface Invoice {
  id: string;
  number: string;
  account: string;
  contact: string;
  customerId: string | null;
  issued: string;
  due: string;
  subtotal: number;
  taxPct: number;
  tax: number;
  total: number;
  status: 'draft' | 'pending' | 'paid' | 'overdue';
  po: string;
  terms: number;
  lines: OrderLine[];
}

export interface ContentPage {
  id: string;
  title: string;
  handle: string;
  template: 'page' | 'policy' | 'contact' | 'faq';
  status: 'published' | 'draft' | 'hidden';
  updated: string;
  author: string;
  views: number;
  words: number;
}

export interface BlogPost {
  id: string;
  title: string;
  handle: string;
  excerpt: string;
  author: string;
  category: string;
  status: 'published' | 'draft' | 'scheduled';
  published: string;
  readMins: number;
  views: number;
  comments: number;
  cover: string;
  tone: string;
  /** Only the post the editor opens carries its text. */
  body?: string;
}

export interface MediaFile {
  id: string;
  name: string;
  kind: 'image' | 'video' | 'document';
  folder: string;
  category: string;
  sizeKb: number;
  width: number;
  height: number;
  uploaded: string;
  usedIn: number;
  tone: string;
}

export interface MediaFolder {
  id: string;
  name: string;
  count: number;
}

export interface MailMessage {
  id: string;
  from: string;
  email: string;
  subject: string;
  preview: string;
  body: string;
  at: string;
  folder: string;
  unread: boolean;
  starred: boolean;
  /** File name, or empty when there is nothing attached. */
  attachment: string;
  tone: string;
}

export interface MailFolder {
  id: string;
  name: string;
  count: number;
}

export interface ChatChannel {
  id: string;
  name: string;
  kind: 'channel' | 'direct';
  topic: string;
  memberIds: string[];
  unread: number;
}

export interface ChatMessage {
  id: string;
  channelId: string;
  authorId: string;
  at: string;
  text: string;
}

export interface Note {
  id: string;
  notebook: string;
  title: string;
  body: string;
  authorId: string;
  updated: string;
  pinned: boolean;
  tone: string;
  tags: string[];
}

export interface Notebook {
  id: string;
  name: string;
  count: number;
}

export interface ShippingRate {
  id: string;
  name: string;
  price: number;
  minDays: number;
  maxDays: number;
  /** Free above this order value; 0 means never free. */
  freeOver: number;
}

export interface ShippingZone {
  id: string;
  name: string;
  regions: string[];
  status: 'active' | 'paused';
  orders: number;
  rates: ShippingRate[];
}

export interface TaxRate {
  id: string;
  region: string;
  country: string;
  kind: 'sales' | 'vat' | 'gst';
  ratePct: number;
  status: 'active' | 'pending';
  registered: string;
  filing: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  members: number;
  scopes: string[];
  tone: string;
}

export interface Gateway {
  id: string;
  name: string;
  feePct: number;
  feeFixed: number;
  status: 'connected' | 'inactive';
  share: number;
}

export interface StoreApp {
  id: string;
  name: string;
  category: string;
  developer: string;
  status: 'connected' | 'trial' | 'inactive';
  installed: string;
  monthly: number;
  scopes: string[];
  tone: string;
}

export interface BillingLine {
  id: string;
  date: string;
  amount: number;
  status: string;
  period: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  interval: string;
  seats: number;
  storageGb: number;
  feePct: number;
  features: string[];
}
