/*
 * Typed entry to the demo world. Pages import from here (or from a domain
 * file) and never hardcode a figure a JSON file already owns.
 */
import abandonedJson from './abandoned.json';
import activityJson from './activity.json';
import affiliatesJson from './affiliates.json';
import analyticsJson from './analytics.json';
import calendarJson from './calendar.json';
import campaignExtrasJson from './campaign-extras.json';
import campaignsJson from './campaigns.json';
import collectionsJson from './collections.json';
import contentJson from './content.json';
import customerExtrasJson from './customer-extras.json';
import customersJson from './customers.json';
import discountsJson from './discounts.json';
import draftsJson from './drafts.json';
import giftCardsJson from './gift-cards.json';
import inventoryJson from './inventory.json';
import loyaltyJson from './loyalty.json';
import messagesJson from './messages.json';
import orderExtrasJson from './order-extras.json';
import ordersJson from './orders.json';
import paymentsJson from './payments.json';
import productExtrasJson from './product-extras.json';
import productsJson from './products.json';
import returnsJson from './returns.json';
import reviewsJson from './reviews.json';
import segmentsJson from './segments.json';
import settingsJson from './settings.json';
import shippingJson from './shipping.json';
import socialJson from './social.json';
import templatesJson from './templates.json';
import {
  type AbandonedCheckout,
  type Activity,
  type Affiliate,
  type BillingLine,
  type BlogPost,
  type CalendarEvent,
  type Campaign,
  type CampaignExtra,
  type ChatChannel,
  type ChatMessage,
  type Collection,
  type ContentPage,
  type Customer,
  type CustomerExtra,
  type CustomerSegment,
  type Discount,
  type Dispute,
  type Draft,
  type EmailTemplate,
  type Gateway,
  type GiftCard,
  type InventoryItem,
  type Invoice,
  type LoyaltyRedemption,
  type LoyaltyTier,
  type MailFolder,
  type MailMessage,
  type MediaFile,
  type MediaFolder,
  type MessageThread,
  type Note,
  type Notebook,
  type Order,
  type OrderExtra,
  type Payout,
  type Plan,
  type Product,
  type ProductExtra,
  type Report,
  type Return,
  type Review,
  type Role,
  type ShippingZone,
  type SocialAccount,
  type SocialPost,
  type StockStatus,
  type StoreApp,
  type TaxRate,
  type TeamMember,
  type Transaction,
} from './types';
import workspaceJson from './workspace.json';
import worldJson from './world.json';

export const world = worldJson;
export const team = world.team as TeamMember[];

export const products = productsJson.items as Product[];
export const productSummary = productsJson.summary;

export const orders = ordersJson.items as Order[];
export const orderSummary = ordersJson.summary;

export const customers = customersJson.items as Customer[];
export const customerSummary = customersJson.summary;

const customerExtras = customerExtrasJson as Record<string, CustomerExtra>;

export function customerExtra(id: string): CustomerExtra | undefined {
  return customerExtras[id];
}

export const segments = segmentsJson.items as CustomerSegment[];
export const segmentSummary = segmentsJson.summary;

export const loyalty = loyaltyJson.program;
export const loyaltyTiers = loyaltyJson.tiers as LoyaltyTier[];
export const loyaltyEarnRules = loyaltyJson.earnRules;
export const redemptions = loyaltyJson.redemptions as LoyaltyRedemption[];

export const threads = messagesJson.threads as MessageThread[];
export const messageSummary = messagesJson.summary;

const campaignExtras = campaignExtrasJson as Record<string, CampaignExtra>;

export function campaignExtra(id: string): CampaignExtra | undefined {
  return campaignExtras[id];
}

export const templates = templatesJson.items as EmailTemplate[];
export const templateSummary = templatesJson.summary;

export const discounts = discountsJson.items as Discount[];
export const discountSummary = discountsJson.summary;

export const socialAccounts = socialJson.accounts as SocialAccount[];
export const socialPosts = socialJson.items as SocialPost[];
export const socialSummary = socialJson.summary;

export const affiliates = affiliatesJson.items as Affiliate[];
export const affiliateSummary = affiliatesJson.summary;

export const balance = paymentsJson.balance;
export const paymentSummary = paymentsJson.summary;
export const paymentMethods = paymentsJson.methods;
export const paymentDays = paymentsJson.days;
export const transactions = paymentsJson.transactions as Transaction[];
export const payouts = paymentsJson.payouts as Payout[];
export const disputes = paymentsJson.disputes as Dispute[];
export const invoices = paymentsJson.invoices as Invoice[];

export const contentPages = contentJson.pages as ContentPage[];
export const pageSummary = contentJson.pageSummary;
export const posts = contentJson.posts as BlogPost[];
export const blogSummary = contentJson.blogSummary;
export const media = contentJson.media as MediaFile[];
export const mediaFolders = contentJson.folders as MediaFolder[];
export const mediaSummary = contentJson.mediaSummary;

export const mail = workspaceJson.mail as MailMessage[];
export const mailFolders = workspaceJson.mailFolders as MailFolder[];
export const mailSummary = workspaceJson.mailSummary;
export const chatChannels = workspaceJson.chatChannels as ChatChannel[];
export const chatMessages = workspaceJson.chatMessages as ChatMessage[];
export const notes = workspaceJson.notes as Note[];
export const notebooks = workspaceJson.notebooks as Notebook[];

export const zones = settingsJson.zones as ShippingZone[];
export const taxRates = settingsJson.taxes as TaxRate[];
export const roles = settingsJson.roles as Role[];
export const gateways = settingsJson.gateways as Gateway[];
export const apps = settingsJson.apps as StoreApp[];
export const billing = settingsJson.billing as BillingLine[];
export const plans = settingsJson.plans as Plan[];

export const analytics = analyticsJson;
export const reports = analyticsJson.reports as Report[];
export const campaigns = campaignsJson.items as Campaign[];
export const campaignSummary = campaignsJson.summary;
export const activity = [...(activityJson as Activity[])].sort((a, b) => (a.at < b.at ? 1 : -1));
export const calendarEvents = calendarJson as CalendarEvent[];
export const shipping = shippingJson;
export const drafts = draftsJson.items as Draft[];
export const draftSummary = draftsJson.summary;
export const returns = returnsJson.items as Return[];
export const returnSummary = returnsJson.summary;
export const abandoned = abandonedJson.items as AbandonedCheckout[];
export const abandonedSummary = abandonedJson.summary;
const orderExtras = orderExtrasJson as Record<string, OrderExtra>;
export const collections = collectionsJson.items as Collection[];
export const inventory = inventoryJson.items as InventoryItem[];
export const locations = inventoryJson.locations;
export const giftCards = giftCardsJson.items as GiftCard[];
export const giftCardSummary = giftCardsJson.summary;
export const reviews = reviewsJson.items as Review[];
export const reviewSummary = reviewsJson.summary;
const productExtras = productExtrasJson as Record<string, ProductExtra>;

export function productExtra(id: string): ProductExtra | undefined {
  return productExtras[id];
}

export function inventoryFor(id: string): InventoryItem | undefined {
  return inventory.find((i) => i.productId === id);
}

export function orderExtra(id: number): OrderExtra | undefined {
  return orderExtras[String(id)];
}

export const ordersToday = orders.filter((o) => o.placed.startsWith(world.today));

export function productById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function campaignById(id: string): Campaign | undefined {
  return campaigns.find((c) => c.id === id);
}

export function socialAccount(id: string): SocialAccount | undefined {
  return socialAccounts.find((a) => a.id === id);
}

export function customerById(id: string): Customer | undefined {
  return customers.find((c) => c.id === id);
}

export function orderById(id: number): Order | undefined {
  return orders.find((o) => o.id === id);
}

export function stockStatus(p: Product): StockStatus {
  if (p.status !== 'active') return 'draft';
  if (p.stock === 0) return 'out of stock';
  if (p.stock < productSummary.lowStockThreshold) return 'low stock';
  return 'in stock';
}

/** Order number as the shop prints it. */
export function orderNo(id: number): string {
  return `#${id}`;
}

export function teamById(id: string): TeamMember | undefined {
  return team.find((m) => m.id === id);
}

/** Events on a given ISO date. */
export function eventsOn(date: string): CalendarEvent[] {
  return calendarEvents.filter((e) => e.date === date);
}

export type {
  AbandonedCheckout,
  Activity,
  Affiliate,
  BillingLine,
  BlogPost,
  CalendarEvent,
  Campaign,
  CampaignExtra,
  ChatChannel,
  ChatMessage,
  Collection,
  ContentPage,
  Customer,
  CustomerExtra,
  CustomerSegment,
  Discount,
  Dispute,
  Draft,
  EmailTemplate,
  Gateway,
  GiftCard,
  InventoryItem,
  Invoice,
  LoyaltyRedemption,
  LoyaltyTier,
  MailFolder,
  MailMessage,
  MediaFile,
  MediaFolder,
  MessageThread,
  Note,
  Notebook,
  Order,
  OrderExtra,
  OrderLine,
  OrderStatus,
  Payout,
  Plan,
  Product,
  ProductExtra,
  ProductStatus,
  Report,
  Return,
  Review,
  Role,
  Segment,
  SegmentRule,
  ShippingRate,
  ShippingZone,
  SocialAccount,
  SocialPost,
  StockStatus,
  StoreApp,
  TaxRate,
  TeamMember,
  Transaction,
} from './types';
