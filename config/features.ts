import {
  Bell,
  CirclePause,
  CreditCard,
  FileClock,
  Milk,
  Route,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type FeatureStatus = "available" | "coming-soon";

export const FEATURES: Array<{
  icon: LucideIcon;
  title: string;
  text: string;
  status: FeatureStatus;
}> = [
  { icon: Users, title: "Customer records", text: "Keep customer details and their delivery history together.", status: "coming-soon" },
  { icon: Milk, title: "Daily milk entry", text: "Record morning and evening quantities in a simple daily list.", status: "coming-soon" },
  { icon: CirclePause, title: "Delivery pauses", text: "Plan a customer’s time away so the delivery record stays clear.", status: "coming-soon" },
  { icon: Route, title: "Routes and staff", text: "Organize customers around your delivery routes and team.", status: "coming-soon" },
  { icon: CreditCard, title: "Milk types and rates", text: "Keep your milk choices and prices clear for each business.", status: "coming-soon" },
  { icon: FileClock, title: "Straightforward bills", text: "Bring delivery entries together to prepare a bill.", status: "coming-soon" },
  { icon: Wallet, title: "Payments and balance", text: "Record payments and see the remaining balance at a glance.", status: "coming-soon" },
  { icon: Bell, title: "Reports and reminders", text: "Make it easier to follow up on the details that need attention.", status: "coming-soon" },
];
