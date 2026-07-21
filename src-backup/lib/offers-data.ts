// ─── Offer Types (15) ─────────────────────────────────────────────────────────
export type OfferTypeId =
  | "percentage"
  | "flat"
  | "b1g1f"
  | "combo"
  | "freebie"
  | "free_delivery"
  | "loyalty_points"
  | "birthday"
  | "welcome"
  | "churn_winback"
  | "festival"
  | "flash"
  | "min_spend"
  | "referral"
  | "clearance";

export interface OfferType {
  id: OfferTypeId;
  label: string;
  shortLabel: string;
  icon: string;
  description: string;
  color: string;
  gradient: string;
  discountDefault: "percentage" | "flat" | "free_item" | "points_multiplier";
  showFields: {
    value: boolean;
    maxCap: boolean;
    minOrder: boolean;
    b1g1fRule: boolean;
    comboBuilder: boolean;
    productTargeting: boolean;
    loyaltyMultiplier: boolean;
    deliveryChannel: boolean;
    festivalTargeting: boolean;
    audienceSegments: boolean;
  };
}

export const offerTypes: OfferType[] = [
  {
    id: "percentage",
    label: "Percentage Discount",
    shortLabel: "% Off",
    icon: "⏷",
    description: "Give a percentage off the total or specific items",
    color: "#3b82f6",
    gradient: "from-blue-500 to-blue-600",
    discountDefault: "percentage",
    showFields: { value: true, maxCap: true, minOrder: true, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: true, audienceSegments: true },
  },
  {
    id: "flat",
    label: "Flat Amount Off",
    shortLabel: "Rs. Off",
    icon: "💰",
    description: "Fixed rupee amount discount on orders",
    color: "#10b981",
    gradient: "from-emerald-500 to-emerald-600",
    discountDefault: "flat",
    showFields: { value: true, maxCap: false, minOrder: true, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: true, audienceSegments: true },
  },
  {
    id: "b1g1f",
    label: "Buy 1 Get 1 Free",
    shortLabel: "B1G1F",
    icon: "🎁",
    description: "Customer buys one, gets another free",
    color: "#f59e0b",
    gradient: "from-amber-500 to-amber-600",
    discountDefault: "free_item",
    showFields: { value: false, maxCap: false, minOrder: false, b1g1fRule: true, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: true, audienceSegments: true },
  },
  {
    id: "combo",
    label: "Combo / Bundle Deal",
    shortLabel: "Combo",
    icon: "📦",
    description: "Bundle multiple items at a special price",
    color: "#8b5cf6",
    gradient: "from-violet-500 to-violet-600",
    discountDefault: "flat",
    showFields: { value: true, maxCap: false, minOrder: false, b1g1fRule: false, comboBuilder: true, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: true, audienceSegments: true },
  },
  {
    id: "freebie",
    label: "Free Item / Freebie",
    shortLabel: "Freebie",
    icon: "🎉",
    description: "Give away a free item with purchase",
    color: "#ec4899",
    gradient: "from-pink-500 to-pink-600",
    discountDefault: "free_item",
    showFields: { value: false, maxCap: false, minOrder: true, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: true, audienceSegments: true },
  },
  {
    id: "free_delivery",
    label: "Free Delivery",
    shortLabel: "Free Ship",
    icon: "🚚",
    description: "Waive delivery fee on qualifying orders",
    color: "#06b6d4",
    gradient: "from-cyan-500 to-cyan-600",
    discountDefault: "flat",
    showFields: { value: false, maxCap: false, minOrder: true, b1g1fRule: false, comboBuilder: false, productTargeting: false, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: true, audienceSegments: true },
  },
  {
    id: "loyalty_points",
    label: "Loyalty / Points Reward",
    shortLabel: "Points",
    icon: "⭐",
    description: "Bonus points multiplier for recurring customers",
    color: "#f97316",
    gradient: "from-orange-500 to-orange-600",
    discountDefault: "points_multiplier",
    showFields: { value: true, maxCap: true, minOrder: true, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: true, deliveryChannel: true, festivalTargeting: true, audienceSegments: true },
  },
  {
    id: "birthday",
    label: "Birthday / Milestone Offer",
    shortLabel: "Birthday",
    icon: "🎂",
    description: "Special offer for customer birthdays or milestones",
    color: "#e11d48",
    gradient: "from-rose-500 to-rose-600",
    discountDefault: "percentage",
    showFields: { value: true, maxCap: true, minOrder: false, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: false, audienceSegments: true },
  },
  {
    id: "welcome",
    label: "New Customer Welcome",
    shortLabel: "Welcome",
    icon: "👋",
    description: "First-time signup or welcome discount",
    color: "#14b8a6",
    gradient: "from-teal-500 to-teal-600",
    discountDefault: "percentage",
    showFields: { value: true, maxCap: true, minOrder: true, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: false, audienceSegments: false },
  },
  {
    id: "churn_winback",
    label: "Churn Win-Back",
    shortLabel: "Win-Back",
    icon: "🔄",
    description: "Auto-flag inactive 30+ day customers with At Risk badge",
    color: "#ef4444",
    gradient: "from-red-500 to-red-600",
    discountDefault: "percentage",
    showFields: { value: true, maxCap: true, minOrder: false, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: false, audienceSegments: false },
  },
  {
    id: "festival",
    label: "Festival / Holiday Offer",
    shortLabel: "Festival",
    icon: "🪔",
    description: "Tied to Nepali, Hindu, or international festivals",
    color: "#d946ef",
    gradient: "from-fuchsia-500 to-fuchsia-600",
    discountDefault: "percentage",
    showFields: { value: true, maxCap: true, minOrder: true, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: true, audienceSegments: true },
  },
  {
    id: "flash",
    label: "Flash / Limited-Time Offer",
    shortLabel: "Flash",
    icon: "⚡",
    description: "Short-duration high-urgency deal",
    color: "#eab308",
    gradient: "from-yellow-500 to-yellow-600",
    discountDefault: "percentage",
    showFields: { value: true, maxCap: true, minOrder: true, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: false, audienceSegments: true },
  },
  {
    id: "min_spend",
    label: "Minimum Spend Threshold",
    shortLabel: "Min Spend",
    icon: "🎯",
    description: "Unlock discount after spending a minimum amount",
    color: "#6366f1",
    gradient: "from-indigo-500 to-indigo-600",
    discountDefault: "percentage",
    showFields: { value: true, maxCap: true, minOrder: true, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: true, audienceSegments: true },
  },
  {
    id: "referral",
    label: "Referral Offer",
    shortLabel: "Referral",
    icon: "🤝",
    description: "Reward customers who refer new buyers",
    color: "#0ea5e9",
    gradient: "from-sky-500 to-sky-600",
    discountDefault: "flat",
    showFields: { value: true, maxCap: true, minOrder: false, b1g1fRule: false, comboBuilder: false, productTargeting: false, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: false, audienceSegments: false },
  },
  {
    id: "clearance",
    label: "Clearance / Overstock",
    shortLabel: "Clearance",
    icon: "📉",
    description: "Deep discounts to move excess inventory",
    color: "#78716c",
    gradient: "from-stone-500 to-stone-600",
    discountDefault: "percentage",
    showFields: { value: true, maxCap: false, minOrder: false, b1g1fRule: false, comboBuilder: false, productTargeting: true, loyaltyMultiplier: false, deliveryChannel: true, festivalTargeting: false, audienceSegments: true },
  },
];

// ─── Festival Calendar Dataset ────────────────────────────────────────────────
export type CalendarSystem = "all" | "nepali_bs" | "hindu" | "ad_international";

export interface Festival {
  id: string;
  name: string;
  emoji: string;
  calendarSystem: CalendarSystem;
  dateAD: string; // approximate AD date for current year
  dateBS?: string;
  color: string;
  bgColor: string;
}

export const festivals: Festival[] = [
  { id: "dashain", name: "Dashain", emoji: "🪔", calendarSystem: "nepali_bs", dateAD: "2026-10-12", dateBS: "2083-06-26", color: "#dc2626", bgColor: "#fef2f2" },
  { id: "tihar", name: "Tihar", emoji: "🪷", calendarSystem: "nepali_bs", dateAD: "2026-11-01", dateBS: "2083-07-16", color: "#f59e0b", bgColor: "#fffbeb" },
  { id: "teej", name: "Teej", emoji: "💃", calendarSystem: "nepali_bs", dateAD: "2026-08-28", dateBS: "2083-05-12", color: "#e11d48", bgColor: "#fff1f2" },
  { id: "new_year_bs", name: "New Year BS", emoji: "🇳🇵", calendarSystem: "nepali_bs", dateAD: "2027-04-14", dateBS: "2084-01-01", color: "#1d4ed8", bgColor: "#eff6ff" },
  { id: "republic_day", name: "Republic Day", emoji: "🏛️", calendarSystem: "nepali_bs", dateAD: "2026-05-29", dateBS: "2083-02-15", color: "#059669", bgColor: "#ecfdf5" },
  { id: "constitution_day", name: "Constitution Day", emoji: "📜", calendarSystem: "nepali_bs", dateAD: "2026-09-19", dateBS: "2083-06-03", color: "#7c3aed", bgColor: "#f5f3ff" },
  { id: "holi", name: "Holi", emoji: "🎨", calendarSystem: "hindu", dateAD: "2027-03-14", color: "#d946ef", bgColor: "#fdf4ff" },
  { id: "eid", name: "Eid", emoji: "🌙", calendarSystem: "hindu", dateAD: "2026-06-27", color: "#059669", bgColor: "#ecfdf5" },
  { id: "christmas", name: "Christmas", emoji: "🎄", calendarSystem: "ad_international", dateAD: "2026-12-25", color: "#16a34a", bgColor: "#f0fdf4" },
  { id: "new_year_ad", name: "New Year AD", emoji: "🎆", calendarSystem: "ad_international", dateAD: "2027-01-01", color: "#6366f1", bgColor: "#eef2ff" },
  { id: "valentines", name: "Valentine's Day", emoji: "❤️", calendarSystem: "ad_international", dateAD: "2027-02-14", color: "#e11d48", bgColor: "#fff1f2" },
];

export function getUpcomingFestivals(count: number = 3): (Festival & { daysUntil: number })[] {
  const now = new Date();
  return festivals
    .map((f) => {
      const festDate = new Date(f.dateAD);
      let diff = Math.ceil((festDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
      // If past, add ~365 days for next occurrence
      if (diff < 0) diff += 365;
      return { ...f, daysUntil: diff };
    })
    .sort((a, b) => a.daysUntil - b.daysUntil)
    .slice(0, count);
}

// ─── Audience Segments ────────────────────────────────────────────────────────
export interface AudienceSegment {
  id: string;
  label: string;
  icon: string;
  description: string;
  estimatedCount: number;
  color: string;
}

export const audienceSegments: AudienceSegment[] = [
  { id: "all", label: "All Customers", icon: "👥", description: "Every customer in your database", estimatedCount: 1420, color: "#3b82f6" },
  { id: "new_signups", label: "New Sign-ups", icon: "✨", description: "Joined in the last 30 days", estimatedCount: 74, color: "#10b981" },
  { id: "churn_risk", label: "Churn Risk", icon: "⚠️", description: "No order in 30+ days", estimatedCount: 38, color: "#ef4444" },
  { id: "loyal", label: "Loyal / Recurring", icon: "💎", description: "5+ orders in last 60 days", estimatedCount: 210, color: "#8b5cf6" },
  { id: "birthday", label: "Birthday This Month", icon: "🎂", description: "Birthday in current month", estimatedCount: 42, color: "#ec4899" },
  { id: "vip", label: "VIP / Milestone", icon: "👑", description: "Top 10% by lifetime spend", estimatedCount: 30, color: "#f59e0b" },
  { id: "referred", label: "Referred Customers", icon: "🤝", description: "Came via referral link", estimatedCount: 96, color: "#0ea5e9" },
  { id: "high_spenders", label: "High Spenders", icon: "💸", description: "Avg order > Rs. 500", estimatedCount: 85, color: "#6366f1" },
];

// ─── Trigger Definitions ──────────────────────────────────────────────────────
export interface TriggerDefinition {
  id: string;
  label: string;
  description: string;
  hasParameter: boolean;
  parameterLabel?: string;
  parameterSuffix?: string;
  parameterDefault?: number;
}

export const triggerDefinitions: TriggerDefinition[] = [
  { id: "first_purchase", label: "First Purchase", description: "Triggered on customer's very first order", hasParameter: false },
  { id: "no_order_days", label: "No Order in N Days", description: "Customer hasn't ordered in specified days", hasParameter: true, parameterLabel: "Days", parameterSuffix: "days", parameterDefault: 30 },
  { id: "nth_purchase", label: "Nth Purchase Milestone", description: "Triggered on every Nth order", hasParameter: true, parameterLabel: "Every", parameterSuffix: "th order", parameterDefault: 5 },
  { id: "birthday_anniversary", label: "Birthday / Anniversary", description: "On customer's birthday or signup anniversary", hasParameter: false },
  { id: "total_spend", label: "Total Spend Exceeds", description: "When lifetime spend crosses threshold", hasParameter: true, parameterLabel: "Amount", parameterSuffix: "Rs.", parameterDefault: 5000 },
  { id: "referral_signup", label: "Referral Sign-up", description: "When a referred customer makes first order", hasParameter: false },
];

// ─── Product / Category Data ──────────────────────────────────────────────────
export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
}

export const productCategories = ["Coffee", "Tea", "Food", "Bakery", "Beverages", "Retail"] as const;

export const productItems: ProductItem[] = [
  { id: "p1", name: "Classic Latte", category: "Coffee", price: 350 },
  { id: "p2", name: "Iced Caramel Macchiato", category: "Coffee", price: 420 },
  { id: "p3", name: "Cappuccino", category: "Coffee", price: 320 },
  { id: "p4", name: "Espresso", category: "Coffee", price: 250 },
  { id: "p5", name: "Cold Brew", category: "Coffee", price: 380 },
  { id: "p6", name: "Americano", category: "Coffee", price: 280 },
  { id: "p7", name: "Matcha Latte", category: "Tea", price: 400 },
  { id: "p8", name: "Herbal Tea Blend", category: "Tea", price: 220 },
  { id: "p9", name: "Green Tea", category: "Tea", price: 180 },
  { id: "p10", name: "Avocado Toast", category: "Food", price: 480 },
  { id: "p11", name: "Club Sandwich", category: "Food", price: 420 },
  { id: "p12", name: "Caesar Salad", category: "Food", price: 380 },
  { id: "p13", name: "Croissant", category: "Bakery", price: 180 },
  { id: "p14", name: "Blueberry Muffin", category: "Bakery", price: 160 },
  { id: "p15", name: "Chocolate Brownie", category: "Bakery", price: 200 },
  { id: "p16", name: "Gluten-Free Brownie", category: "Bakery", price: 220 },
  { id: "p17", name: "Fresh Orange Juice", category: "Beverages", price: 280 },
  { id: "p18", name: "Mango Smoothie", category: "Beverages", price: 320 },
  { id: "p19", name: "Vanilla Latte", category: "Coffee", price: 370 },
  { id: "p20", name: "Oat Milk Latte", category: "Coffee", price: 400 },
];

// ─── Customer Data for Search ─────────────────────────────────────────────────
export interface CustomerSearchItem {
  id: string;
  name: string;
  phone: string;
  lastOrder: string;
  totalSpent: number;
  segment: string;
  isAtRisk: boolean;
}

export const customerSearchData: CustomerSearchItem[] = [
  { id: "c1", name: "Alex Johnson", phone: "9841-234567", lastOrder: "2 days ago", totalSpent: 12000, segment: "Gold", isAtRisk: false },
  { id: "c2", name: "Sarah Miller", phone: "9842-345678", lastOrder: "5 days ago", totalSpent: 9500, segment: "Silver", isAtRisk: false },
  { id: "c3", name: "Michael Chen", phone: "9843-456789", lastOrder: "8 days ago", totalSpent: 8200, segment: "Silver", isAtRisk: false },
  { id: "c4", name: "Lisa Park", phone: "9844-567890", lastOrder: "3 days ago", totalSpent: 6700, segment: "Bronze", isAtRisk: false },
  { id: "c5", name: "Tom Richards", phone: "9845-678901", lastOrder: "12 days ago", totalSpent: 5800, segment: "Bronze", isAtRisk: false },
  { id: "c6", name: "John Doe", phone: "9846-789012", lastOrder: "35 days ago", totalSpent: 14200, segment: "Gold", isAtRisk: true },
  { id: "c7", name: "Jane Smith", phone: "9847-890123", lastOrder: "42 days ago", totalSpent: 7800, segment: "Silver", isAtRisk: true },
  { id: "c8", name: "Carlos Reyes", phone: "9848-901234", lastOrder: "38 days ago", totalSpent: 11500, segment: "Gold", isAtRisk: true },
  { id: "c9", name: "Priya Sharma", phone: "9849-012345", lastOrder: "31 days ago", totalSpent: 6200, segment: "Silver", isAtRisk: true },
  { id: "c10", name: "Rajan Thapa", phone: "9851-123456", lastOrder: "1 day ago", totalSpent: 18500, segment: "Platinum", isAtRisk: false },
  { id: "c11", name: "Sita Gurung", phone: "9852-234567", lastOrder: "4 days ago", totalSpent: 4200, segment: "Bronze", isAtRisk: false },
  { id: "c12", name: "Binod Shrestha", phone: "9853-345678", lastOrder: "45 days ago", totalSpent: 3100, segment: "Bronze", isAtRisk: true },
];

// ─── Delivery Channels ────────────────────────────────────────────────────────
export interface DeliveryChannel {
  id: string;
  label: string;
  icon: string;
  description: string;
}

export const deliveryChannels: DeliveryChannel[] = [
  { id: "sms", label: "SMS", icon: "💬", description: "Text message to customer's phone" },
  { id: "whatsapp", label: "WhatsApp", icon: "📱", description: "WhatsApp message with rich media" },
  { id: "email", label: "Email", icon: "📧", description: "Email campaign with offer details" },
  { id: "push", label: "Push Notification", icon: "🔔", description: "App push notification" },
  { id: "qr", label: "QR Code / In-Store", icon: "📷", description: "Printable QR code for in-store display" },
  { id: "link", label: "Shareable Link", icon: "🔗", description: "URL link for social media sharing" },
];

// ─── AI Suggestion Templates ──────────────────────────────────────────────────
export interface AISuggestion {
  id: string;
  title: string;
  description: string;
  offerType: OfferTypeId;
  discountValue: number;
  reason: string;
}

export const aiSuggestions: AISuggestion[] = [
  { id: "ai1", title: "Win Back Inactive Customers", description: "20% off for customers inactive 30+ days", offerType: "churn_winback", discountValue: 20, reason: "38 customers at churn risk — a targeted 20% discount could recover Rs. 15,000+ in monthly revenue" },
  { id: "ai2", title: "Espresso + Croissant Bundle", description: "Combo deal at Rs. 350 (save Rs. 80)", offerType: "combo", discountValue: 80, reason: "These items are frequently purchased together — bundling could boost morning revenue by ~8%" },
  { id: "ai3", title: "Flash Happy Hour", description: "15% off all cold beverages 2-4 PM", offerType: "flash", discountValue: 15, reason: "Sales dip 40% during 2-4 PM — a flash deal could increase afternoon traffic" },
  { id: "ai4", title: "Dashain Festival Special", description: "Buy 1 Get 1 on all lattes during Dashain week", offerType: "b1g1f", discountValue: 0, reason: "Dashain is the biggest festival — capitalize on increased foot traffic" },
  { id: "ai5", title: "Loyalty Points Boost", description: "3x points on all orders this weekend", offerType: "loyalty_points", discountValue: 3, reason: "614 active loyalty members — a points boost could drive 25% more weekend visits" },
];

// ─── Form State Type ──────────────────────────────────────────────────────────
export interface OfferFormState {
  offerType: OfferTypeId | null;
  campaignName: string;
  discountType: "percentage" | "flat" | "free_item" | "points_multiplier";
  discountValue: string;
  maxCap: string;
  minOrderValue: string;
  promoCode: string;
  promoCodeMode: "auto" | "custom";
  usesPerCustomer: "unlimited" | "once" | "custom";
  customUsesCount: string;
  // Product targeting
  productScope: "all" | "category" | "items" | "combo";
  selectedCategories: string[];
  selectedProducts: string[];
  excludedProducts: string[];
  b1g1fRule: "same" | "cheapest" | "specific";
  b1g1fSpecificItem: string;
  comboItems: { productId: string; quantity: number }[];
  comboPrice: string;
  // Audience
  selectedSegments: string[];
  enabledTriggers: string[];
  triggerParams: Record<string, number>;
  selectedCustomers: string[];
  // Festival
  calendarFilter: CalendarSystem;
  selectedFestivals: string[];
  customFestivals: { name: string; date: string; calendarSystem: CalendarSystem }[];
  // Schedule
  startDate: string;
  endDate: string;
  activeHours: "all_day" | "happy_hour" | "lunch" | "evening" | "custom";
  customStartTime: string;
  customEndTime: string;
  recurrence: "one_time" | "weekly" | "monthly" | "every_birthday" | "every_festival";
  totalUsageCap: string;
  unlimitedUsage: boolean;
  // Delivery
  selectedChannels: string[];
}

export const initialFormState: OfferFormState = {
  offerType: null,
  campaignName: "",
  discountType: "percentage",
  discountValue: "",
  maxCap: "",
  minOrderValue: "",
  promoCode: "",
  promoCodeMode: "auto",
  usesPerCustomer: "unlimited",
  customUsesCount: "",
  productScope: "all",
  selectedCategories: [],
  selectedProducts: [],
  excludedProducts: [],
  b1g1fRule: "same",
  b1g1fSpecificItem: "",
  comboItems: [],
  comboPrice: "",
  selectedSegments: ["all"],
  enabledTriggers: [],
  triggerParams: {},
  selectedCustomers: [],
  calendarFilter: "all",
  selectedFestivals: [],
  customFestivals: [],
  startDate: "",
  endDate: "",
  activeHours: "all_day",
  customStartTime: "09:00",
  customEndTime: "17:00",
  recurrence: "one_time",
  totalUsageCap: "",
  unlimitedUsage: true,
  selectedChannels: [],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
export function generatePromoCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "RB-";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export function getOfferTypeById(id: OfferTypeId | null): OfferType | undefined {
  if (!id) return undefined;
  return offerTypes.find((t) => t.id === id);
}
