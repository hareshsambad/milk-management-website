"use client";

import { useState } from "react";
import { CreditCard, X } from "lucide-react";

export interface PlanSummary {
  status: "trial" | "active" | "expired";
  customers: number | null;
  features: { monthly: boolean; biweekly: boolean; weekly: boolean; daily: boolean; qr: boolean };
  quota: number;
  used: number;
  trialEndsAt: string;
  price: number;
  whatsappCost: number;
  margin: number;
  marginPercent: number;
}

// Keep in sync with dairy-backend/src/distributors/plan.ts (backend is the source of truth on save).
const SLABS = [100, 200, 300, 400, 500, 600, 700, 800, 900];
const RATES = {
  monthly: { label: "Monthly bill", note: "Compulsory", price: 99, messages: 100 },
  biweekly: { label: "Bi-weekly bill", note: "+1 bill on 15th", price: 39, messages: 100 },
  weekly: { label: "Weekly bill", note: "+3 bills a month", price: 99, messages: 300 },
  daily: { label: "Daily message", note: "+30 messages", price: 899, messages: 3000 },
  qr: { label: "QR on month-end statement", note: "₹1 / customer", price: 100, messages: 0 },
} as const;
type Addon = "biweekly" | "weekly" | "daily" | "qr";
const ADDONS: Addon[] = ["biweekly", "weekly", "daily", "qr"];

function preview(customers: number, picked: Record<Addon, boolean>) {
  const keys = ["monthly", ...ADDONS.filter((k) => picked[k])] as (keyof typeof RATES)[];
  const blocks = customers / 100;
  const price = keys.reduce((s, k) => s + RATES[k].price, 0) * blocks;
  const quota = keys.reduce((s, k) => s + RATES[k].messages, 0) * blocks;
  const cost = quota * 0.15 + (picked.qr ? customers * 0.6 : 0);
  return { price, quota, cost, margin: price - cost, pct: price ? Math.round(((price - cost) / price) * 100) : 0 };
}

const rupee = (n: number) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export function PlanBadge({ plan }: { plan?: PlanSummary }) {
  if (!plan) return null;
  const label =
    plan.status === "active"
      ? `${plan.customers} customers · ${rupee(plan.price)}/mo`
      : plan.status === "trial"
      ? `Free trial till ${new Date(plan.trialEndsAt).toLocaleDateString("en-IN")}`
      : "Trial ended · no plan";
  const tone =
    plan.status === "active" ? "text-emerald-300" : plan.status === "trial" ? "text-amber-300" : "text-rose-300";
  return (
    <div className="flex items-center justify-between text-xs">
      <span className={tone}>{label}</span>
      <span className="text-[#B0BDB5]">
        {plan.used}/{plan.quota} msgs
      </span>
    </div>
  );
}

export function PlanEditor({
  dairyName,
  plan,
  onClose,
  onSave,
}: {
  dairyName: string;
  plan?: PlanSummary;
  onClose: () => void;
  onSave: (body: { customers: number | null } & Record<Addon, boolean>) => Promise<void>;
}) {
  const active = plan?.status === "active";
  const [customers, setCustomers] = useState<number>(plan?.customers ?? 100);
  const [picked, setPicked] = useState<Record<Addon, boolean>>({
    biweekly: active && !!plan?.features.biweekly,
    weekly: active && !!plan?.features.weekly,
    daily: active && !!plan?.features.daily,
    qr: active && !!plan?.features.qr,
  });
  const [saving, setSaving] = useState(false);
  const p = preview(customers, picked);

  const save = async (body: Parameters<typeof onSave>[0]) => {
    setSaving(true);
    try {
      await onSave(body);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`Plan for ${dairyName}`}>
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#111F19] border border-[#2A3B31] p-5 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">Customize plan</h3>
            <p className="text-xs text-[#7E9285]">{dairyName}</p>
          </div>
          <button type="button" onClick={onClose} className="p-1 text-[#7E9285] hover:text-white" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-[#B0BDB5]">Customers (up to)</p>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {SLABS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={customers === n}
                onClick={() => setCustomers(n)}
                className={`py-2 rounded-lg text-sm font-semibold border transition-colors ${
                  customers === n
                    ? "bg-[#2E8B57] border-[#66D19E] text-white"
                    : "bg-[#182820] border-[#2A3B31] text-[#B0BDB5] hover:border-[#66D19E]/50"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-[#B0BDB5]">Messages</p>
          <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#182820] border border-[#2A3B31] opacity-80">
            <span className="flex items-center gap-2 text-sm text-white">
              <input type="checkbox" checked disabled className="accent-[#66D19E]" />
              {RATES.monthly.label} <span className="text-[10px] text-[#7E9285]">{RATES.monthly.note}</span>
            </span>
            <span className="text-xs text-[#B0BDB5]">{rupee(RATES.monthly.price)} / 100</span>
          </label>
          {ADDONS.map((k) => (
            <label key={k} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#182820] border border-[#2A3B31] cursor-pointer hover:border-[#66D19E]/50">
              <span className="flex items-center gap-2 text-sm text-white">
                <input
                  type="checkbox"
                  checked={picked[k]}
                  onChange={(e) => setPicked({ ...picked, [k]: e.target.checked })}
                  className="accent-[#66D19E]"
                />
                {RATES[k].label} <span className="text-[10px] text-[#7E9285]">{RATES[k].note}</span>
              </span>
              <span className="text-xs text-[#B0BDB5]">+{rupee(RATES[k].price)} / 100</span>
            </label>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-3 rounded-xl bg-[#182820] border border-[#2A3B31]">
            <p className="text-[#7E9285]">Price to customer</p>
            <p className="text-xl font-bold text-white">{rupee(p.price)}<span className="text-xs font-normal">/mo</span></p>
          </div>
          <div className="p-3 rounded-xl bg-[#182820] border border-[#2A3B31]">
            <p className="text-[#7E9285]">Message quota</p>
            <p className="text-xl font-bold text-white">{p.quota.toLocaleString("en-IN")}<span className="text-xs font-normal">/mo</span></p>
          </div>
          <div className="p-3 rounded-xl bg-[#182820] border border-[#2A3B31]">
            <p className="text-[#7E9285]">WhatsApp cost (max)</p>
            <p className="text-base font-semibold text-rose-200">{rupee(p.cost)}</p>
          </div>
          <div className="p-3 rounded-xl bg-[#182820] border border-[#2A3B31]">
            <p className="text-[#7E9285]">Your margin</p>
            <p className="text-base font-semibold text-emerald-300">{rupee(p.margin)} ({p.pct}%)</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            disabled={saving}
            onClick={() => save({ customers: null, biweekly: false, weekly: false, daily: false, qr: false })}
            className="px-3 py-2 rounded-lg text-xs text-rose-200 border border-rose-800/60 hover:bg-rose-950/60 disabled:opacity-50"
          >
            Remove plan
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => save({ customers, ...picked })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-[#2E8B57] hover:bg-[#3aa76a] text-white disabled:opacity-50"
          >
            <CreditCard className="w-4 h-4" />
            {saving ? "Saving..." : "Save plan"}
          </button>
        </div>
      </div>
    </div>
  );
}
