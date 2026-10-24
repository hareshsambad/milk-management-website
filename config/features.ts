import {
  Bell,
  CalendarCheck,
  CheckCircle2,
  CirclePause,
  CreditCard,
  FileCheck,
  FileClock,
  IndianRupee,
  LayoutDashboard,
  MessageSquare,
  Milk,
  Receipt,
  Route,
  Send,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type FeatureStatus = "available" | "coming-soon";

export interface ProductFeature {
  icon: LucideIcon;
  title: string;
  text: string;
  category: "Dairy Operations" | "Billing and Payments" | "Customer Communication" | "Reporting and Insights";
  status: FeatureStatus;
  badge?: string;
  anchor?: string;
}

export const FEATURES: ProductFeature[] = [
  // Dairy Operations
  {
    icon: Users,
    title: "Customer & Farmer Management",
    text: "Store customer profiles, contact numbers, active routes, and milk preferences in one organized directory.",
    category: "Dairy Operations",
    status: "available",
    badge: "Core Feature",
  },
  {
    icon: Milk,
    title: "Daily Milk Collection Records",
    text: "Quickly record daily milk quantities with rapid entry inputs tailored for morning rounds and collection desks.",
    category: "Dairy Operations",
    status: "available",
  },
  {
    icon: CalendarCheck,
    title: "Morning & Evening Entries",
    text: "Separate delivery sessions clearly between morning and evening shifts, supporting variable quantities per house.",
    category: "Dairy Operations",
    status: "available",
  },
  {
    icon: CirclePause,
    title: "Delivery Pauses & Vacations",
    text: "Schedule customer pauses effortlessly so morning delivery rounds stay accurate and no unwarranted charges appear.",
    category: "Dairy Operations",
    status: "available",
  },

  // Billing and Payments
  {
    icon: Receipt,
    title: "Dedicated Bill View",
    text: "Inspect invoice-level billing breakdowns with bill IDs, monthly periods, quantities, due dates, and settlement status.",
    category: "Billing and Payments",
    status: "available",
    badge: "Newly Launched",
    anchor: "billing",
  },
  {
    icon: CreditCard,
    title: "Milk Rate Management",
    text: "Set fixed or category-based rates per liter with flexibility for buffalo milk, cow milk, and custom customer pricing.",
    category: "Billing and Payments",
    status: "available",
  },
  {
    icon: IndianRupee,
    title: "Automated Amount Calculations",
    text: "Eliminate manual calculator errors. Invoices aggregate monthly morning and evening entries multiplied by verified rates.",
    category: "Billing and Payments",
    status: "available",
  },
  {
    icon: Wallet,
    title: "Payment & Balance Tracking",
    text: "Log customer payments as Paid, Pending, or Overdue to maintain a real-time ledger of outstanding balances.",
    category: "Billing and Payments",
    status: "available",
  },

  // Customer Communication
  {
    icon: MessageSquare,
    title: "WhatsApp Cloud API Integration",
    text: "Connect with customers on WhatsApp using official Meta Cloud API infrastructure for enterprise-grade deliverability.",
    category: "Customer Communication",
    status: "available",
    badge: "Newly Launched",
    anchor: "whatsapp",
  },
  {
    icon: Send,
    title: "Instant WhatsApp Bill Delivery",
    text: "Dispatch clear, professional bill summaries directly to customer phones with total liters, rate, amount, and payment status.",
    category: "Customer Communication",
    status: "available",
    badge: "High Impact",
    anchor: "whatsapp",
  },
  {
    icon: Bell,
    title: "Friendly Payment Reminders",
    text: "Help customers settle invoices on time with courteous WhatsApp reminders showing exact amounts and due dates.",
    category: "Customer Communication",
    status: "available",
  },

  // Reporting and Insights
  {
    icon: LayoutDashboard,
    title: "Distributor & Route Overview",
    text: "Track total active customers, total milk liters delivered, and cumulative revenue from an executive dashboard.",
    category: "Reporting and Insights",
    status: "available",
  },
  {
    icon: Route,
    title: "Delivery Routes & Staff Organization",
    text: "Organize delivery drops by neighborhood and route sequence to make morning rounds fast and efficient.",
    category: "Reporting and Insights",
    status: "available",
  },
  {
    icon: TrendingUp,
    title: "Reports & Business Insights",
    text: "Generate periodic collection totals and revenue analytics to evaluate business growth and customer retention.",
    category: "Reporting and Insights",
    status: "coming-soon",
    badge: "In Development",
  },
];

export const FEATURE_CATEGORIES = [
  "All",
  "Dairy Operations",
  "Billing and Payments",
  "Customer Communication",
  "Reporting and Insights",
] as const;
