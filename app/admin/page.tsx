"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import Link from "@/components/static-link";
import { BACKEND_API_BASE } from "@/lib/api-config";
import { PlanBadge, PlanEditor, type PlanSummary } from "@/components/admin/plan-editor";
import {
  Users,
  Store,
  ShieldAlert,
  Search,
  Filter,
  RefreshCw,
  Power,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Building2,
  Phone,
  Mail,
  UserCheck,
  UserX,
  AlertTriangle,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";

interface Distributor {
  did: string;
  dairyName: string;
  isActive: boolean;
  user: {
    uid: string;
    name: string;
    email: string;
    phoneNumber: string;
    isActive: boolean;
  };
  customerCount: number;
  activeCustomerCount: number;
  plan?: PlanSummary;
}

const TOKEN_KEY = "dairy_admin_token";

interface Customer {
  cid: string;
  uniqueNumber: string;
  name: string;
  phoneNumber: string;
  liters: number;
  price: number;
  notificationChannel: string;
  isActive: boolean;
  distributor: {
    did: string;
    dairyName: string;
  };
}

export default function AdminPortalPage() {
  const [activeTab, setActiveTab] = useState<"distributors" | "customers">("distributors");

  // Distributors State
  const [distributors, setDistributors] = useState<Distributor[]>([]);
  const [loadingDistributors, setLoadingDistributors] = useState(true);
  const [distributorSearch, setDistributorSearch] = useState("");
  const [distributorStatusFilter, setDistributorStatusFilter] = useState<"all" | "active" | "inactive">("all");

  // Customers State
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loadingCustomers, setLoadingCustomers] = useState(false);
  const [customerSearch, setCustomerSearch] = useState("");
  const [selectedDistributorId, setSelectedDistributorId] = useState("");
  const [selectedDistributorNameQuery, setSelectedDistributorNameQuery] = useState("");
  const [customerStatusFilter, setCustomerStatusFilter] = useState<"all" | "active" | "inactive">("all");

  // Status Mutation State
  const [processingDid, setProcessingDid] = useState<string | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    distributor: Distributor;
    targetStatus: boolean;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<{
    text: string;
    type: "success" | "error" | "info";
  } | null>(null);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [planFor, setPlanFor] = useState<Distributor | null>(null);

  // Admin session: the /distributors API requires an admin bearer token.
  const [token, setToken] = useState<string | null>(null);
  const [tokenChecked, setTokenChecked] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  useEffect(() => {
    try {
      // Read after hydration: the page is prerendered, so sessionStorage only exists on the client.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToken(sessionStorage.getItem(TOKEN_KEY));
    } catch {}
    setTokenChecked(true);
  }, []);

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {}
    setToken(null);
  }, []);

  const authFetch = useCallback(
    async (path: string, init: RequestInit = {}) => {
      const res = await fetch(`${BACKEND_API_BASE}${path}`, {
        ...init,
        headers: { "Content-Type": "application/json", ...init.headers, Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) logout();
      return res;
    },
    [token, logout]
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch(`${BACKEND_API_BASE}/auth/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.accessToken) throw new Error(data.message || "Login failed");
      try {
        sessionStorage.setItem(TOKEN_KEY, data.accessToken);
      } catch {}
      setToken(data.accessToken);
      setLoginPassword("");
    } catch (err: any) {
      setLoginError(err?.message || "Login failed");
    } finally {
      setLoggingIn(false);
    }
  };

  const showToast = useCallback((text: string, type: "success" | "error" | "info" = "info") => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  }, []);

  // Fetch Distributors
  const fetchDistributors = useCallback(async () => {
    try {
      setLoadingDistributors(true);
      const res = await authFetch(`/distributors`);
      if (!res.ok) {
        throw new Error(`Failed to fetch distributors (${res.status})`);
      }
      const data: Distributor[] = await res.json();
      setDistributors(Array.isArray(data) ? data : []);
    } catch (err: any) {
      showToast(err?.message || "Failed to load distributors", "error");
    } finally {
      setLoadingDistributors(false);
    }
  }, [showToast, authFetch]);

  // Fetch Customers with filters
  const fetchCustomers = useCallback(async () => {
    try {
      setLoadingCustomers(true);
      const params = new URLSearchParams();
      if (selectedDistributorId.trim()) {
        params.set("distributorId", selectedDistributorId.trim());
      }
      if (selectedDistributorNameQuery.trim()) {
        params.set("distributorName", selectedDistributorNameQuery.trim());
      }
      if (customerSearch.trim()) {
        params.set("search", customerSearch.trim());
      }
      if (customerStatusFilter !== "all") {
        params.set("status", customerStatusFilter);
      }

      const res = await authFetch(`/distributors/customers?${params.toString()}`);
      if (!res.ok) {
        throw new Error(`Failed to fetch customers (${res.status})`);
      }
      const data: Customer[] = await res.json();
      setCustomers(Array.isArray(data) ? data : []);
    } catch (err: any) {
      showToast(err?.message || "Failed to load customers", "error");
    } finally {
      setLoadingCustomers(false);
    }
  }, [selectedDistributorId, selectedDistributorNameQuery, customerSearch, customerStatusFilter, showToast, authFetch]);

  useEffect(() => {
    if (token) fetchDistributors();
  }, [fetchDistributors, token]);

  useEffect(() => {
    if (activeTab === "customers" && token) {
      fetchCustomers();
    }
  }, [activeTab, fetchCustomers, token]);

  // Handle Distributor Status Toggle
  const handleToggleStatus = async (distributor: Distributor, newStatus: boolean) => {
    setConfirmDialog(null);
    setProcessingDid(distributor.did);

    try {
      const res = await authFetch(`/distributors/${encodeURIComponent(distributor.did)}/status`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: newStatus }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `Failed to update status (${res.status})`);
      }

      const result = await res.json();
      showToast(
        newStatus
          ? `Distributor "${distributor.dairyName}" activated.`
          : `Distributor "${distributor.dairyName}" & ${result.updatedCustomersCount ?? 0} customers deactivated.`,
        newStatus ? "success" : "info"
      );

      // Refresh distributors and customers
      await fetchDistributors();
      if (activeTab === "customers") {
        await fetchCustomers();
      }
    } catch (err: any) {
      showToast(err?.message || "Failed to update distributor status", "error");
    } finally {
      setProcessingDid(null);
    }
  };

  const savePlan = async (distributor: Distributor, body: Record<string, unknown>) => {
    try {
      const res = await authFetch(`/distributors/${encodeURIComponent(distributor.did)}/plan`, {
        method: "PATCH",
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `Failed to save plan (${res.status})`);
      setDistributors((list) => list.map((d) => (d.did === distributor.did ? { ...d, plan: data.plan } : d)));
      setPlanFor(null);
      showToast(`Plan saved for "${distributor.dairyName}".`, "success");
    } catch (err: any) {
      showToast(err?.message || "Failed to save plan", "error");
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filtered Distributors in Memory
  const filteredDistributors = useMemo(() => {
    return distributors.filter((d) => {
      const q = distributorSearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        d.dairyName.toLowerCase().includes(q) ||
        d.did.toLowerCase().includes(q) ||
        d.user.name.toLowerCase().includes(q) ||
        d.user.email.toLowerCase().includes(q) ||
        d.user.phoneNumber.includes(q);

      const matchStatus =
        distributorStatusFilter === "all" ||
        (distributorStatusFilter === "active" && d.isActive) ||
        (distributorStatusFilter === "inactive" && !d.isActive);

      return matchSearch && matchStatus;
    });
  }, [distributors, distributorSearch, distributorStatusFilter]);

  // Overall Stats
  const stats = useMemo(() => {
    const total = distributors.length;
    const active = distributors.filter((d) => d.isActive).length;
    const inactive = total - active;
    const totalCustomers = distributors.reduce((sum, d) => sum + (d.customerCount || 0), 0);
    return { total, active, inactive, totalCustomers };
  }, [distributors]);

  // When clicking on a distributor's customers badge, switch to Customers tab and filter by that distributor
  const filterByDistributor = (did: string, dairyName: string) => {
    setSelectedDistributorId(did);
    setSelectedDistributorNameQuery("");
    setActiveTab("customers");
  };

  if (!tokenChecked) return null;
  if (!token) {
    return (
      <main className="min-h-screen bg-[#0B1512] text-[#F4F7F4] pt-24 pb-20 px-4 flex items-start justify-center">
        <form onSubmit={handleLogin} className="w-full max-w-sm mt-10 p-6 rounded-2xl bg-[#111F19] border border-[#2A3B31] space-y-4">
          <h1 className="text-xl font-semibold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-[#66D19E]" /> Admin login
          </h1>
          <label className="block text-xs text-[#B0BDB5] space-y-1">
            <span>Email</span>
            <input type="email" required autoComplete="username" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-[#182820] border border-[#2A3B31] text-white text-sm" />
          </label>
          <label className="block text-xs text-[#B0BDB5] space-y-1">
            <span>Password</span>
            <input type="password" required autoComplete="current-password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-[#182820] border border-[#2A3B31] text-white text-sm" />
          </label>
          {loginError && <p role="alert" className="text-xs text-rose-300">{loginError}</p>}
          <button type="submit" disabled={loggingIn} className="w-full py-2 rounded-lg bg-[#2E8B57] hover:bg-[#3aa76a] text-white text-sm font-semibold disabled:opacity-50">
            {loggingIn ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0B1512] text-[#F4F7F4] pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      {planFor && (
        <PlanEditor
          dairyName={planFor.dairyName}
          plan={planFor.plan}
          onClose={() => setPlanFor(null)}
          onSave={(body) => savePlan(planFor, body)}
        />
      )}
      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl backdrop-blur-md border transition-all duration-300 ${
            toastMessage.type === "success"
              ? "bg-[#166534]/90 border-[#22c55e]/40 text-emerald-100"
              : toastMessage.type === "error"
              ? "bg-rose-950/90 border-rose-500/40 text-rose-100"
              : "bg-[#182820]/95 border-[#2A3B31] text-[#F4F7F4]"
          }`}
          role="status"
        >
          {toastMessage.type === "success" && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
          {toastMessage.type === "error" && <XCircle className="w-5 h-5 text-rose-400 shrink-0" />}
          {toastMessage.type === "info" && <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />}
          <span className="text-sm font-medium">{toastMessage.text}</span>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#111F19] border border-[#2A3B31] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-amber-400">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="text-lg font-semibold text-white">
                {confirmDialog.targetStatus ? "Activate Distributor?" : "Deactivate Distributor & Customers?"}
              </h3>
            </div>

            <div className="text-sm text-[#B0BDB5] space-y-2">
              <p>
                Are you sure you want to {confirmDialog.targetStatus ? "activate" : "deactivate"}{" "}
                <span className="font-semibold text-white">
                  &quot;{confirmDialog.distributor.dairyName}&quot;
                </span>
                ?
              </p>
              {!confirmDialog.targetStatus && (
                <div className="p-3 bg-rose-950/40 border border-rose-800/40 rounded-lg text-rose-200 text-xs">
                  <strong>Important:</strong> Deactivating will automatically set all{" "}
                  <strong>{confirmDialog.distributor.customerCount} associated customers</strong> to inactive and block
                  login/signup for this account.
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="px-4 py-2 text-sm rounded-lg border border-[#2A3B31] hover:bg-[#182820] text-[#B0BDB5]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleToggleStatus(confirmDialog.distributor, confirmDialog.targetStatus)}
                className={`px-4 py-2 text-sm font-medium rounded-lg text-white transition-colors ${
                  confirmDialog.targetStatus
                    ? "bg-[#2E8B57] hover:bg-[#257247]"
                    : "bg-rose-600 hover:bg-rose-700"
                }`}
              >
                {confirmDialog.targetStatus ? "Confirm Activation" : "Deactivate All"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#2A3B31] pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-[#166534]/30 border border-[#22c55e]/30 text-[#66D19E] mb-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>DairyDesk System Administration</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Distributor &amp; Customer Directory
            </h1>
            <p className="text-sm text-[#B0BDB5] mt-1">
              Manage distributor active states, cascade deactivations to customers, and filter records across accounts.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center gap-2 p-1 bg-[#111F19] border border-[#2A3B31] rounded-xl self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab("distributors")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "distributors"
                  ? "bg-[#2E8B57] text-white shadow-lg shadow-[#2E8B57]/20"
                  : "text-[#B0BDB5] hover:text-white hover:bg-[#182820]"
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Distributors</span>
              <span className="text-xs px-1.5 py-0.5 rounded-full bg-black/30 font-mono">
                {distributors.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("customers")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "customers"
                  ? "bg-[#2E8B57] text-white shadow-lg shadow-[#2E8B57]/20"
                  : "text-[#B0BDB5] hover:text-white hover:bg-[#182820]"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Customers</span>
              {selectedDistributorId && (
                <span className="w-2 h-2 rounded-full bg-[#66D19E] animate-pulse" />
              )}
            </button>
          </div>
        </div>

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-[#111F19] border border-[#2A3B31]">
            <div className="flex items-center justify-between text-[#B0BDB5] text-xs">
              <span>Total Distributors</span>
              <Store className="w-4 h-4 text-[#66D19E]" />
            </div>
            <div className="text-2xl font-bold mt-2 text-white">{stats.total}</div>
            <div className="text-xs text-[#7E9285] mt-1">Across all regions</div>
          </div>

          <div className="p-4 rounded-xl bg-[#111F19] border border-[#2A3B31]">
            <div className="flex items-center justify-between text-[#B0BDB5] text-xs">
              <span>Active Accounts</span>
              <UserCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold mt-2 text-emerald-400">{stats.active}</div>
            <div className="text-xs text-[#7E9285] mt-1">Operational &amp; billing</div>
          </div>

          <div className="p-4 rounded-xl bg-[#111F19] border border-[#2A3B31]">
            <div className="flex items-center justify-between text-[#B0BDB5] text-xs">
              <span>Inactive / Deactivated</span>
              <UserX className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-2xl font-bold mt-2 text-rose-400">{stats.inactive}</div>
            <div className="text-xs text-[#7E9285] mt-1">Login &amp; signup blocked</div>
          </div>

          <div className="p-4 rounded-xl bg-[#111F19] border border-[#2A3B31]">
            <div className="flex items-center justify-between text-[#B0BDB5] text-xs">
              <span>Connected Customers</span>
              <Users className="w-4 h-4 text-[#66D19E]" />
            </div>
            <div className="text-2xl font-bold mt-2 text-white">{stats.totalCustomers}</div>
            <div className="text-xs text-[#7E9285] mt-1">Aggregated customer base</div>
          </div>
        </div>

        {/* TAB 1: DISTRIBUTORS VIEW */}
        {activeTab === "distributors" && (
          <div className="space-y-6">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#111F19] border border-[#2A3B31]">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7E9285]" />
                <input
                  type="text"
                  placeholder="Search by Dairy Name, Owner Name, Email, Phone, or Distributor ID..."
                  value={distributorSearch}
                  onChange={(e) => setDistributorSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-[#182820] border border-[#2A3B31] rounded-lg text-sm text-white placeholder-[#7E9285] focus:outline-none focus:border-[#66D19E]"
                />
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={distributorStatusFilter}
                  onChange={(e) => setDistributorStatusFilter(e.target.value as any)}
                  className="px-3 py-2 bg-[#182820] border border-[#2A3B31] rounded-lg text-sm text-[#F4F7F4] focus:outline-none focus:border-[#66D19E]"
                >
                  <option value="all">All Statuses ({distributors.length})</option>
                  <option value="active">Active Only ({stats.active})</option>
                  <option value="inactive">Inactive Only ({stats.inactive})</option>
                </select>

                <button
                  type="button"
                  onClick={fetchDistributors}
                  disabled={loadingDistributors}
                  className="p-2 bg-[#182820] border border-[#2A3B31] rounded-lg text-[#B0BDB5] hover:text-white transition-colors"
                  title="Refresh Distributors List"
                >
                  <RefreshCw className={`w-4 h-4 ${loadingDistributors ? "animate-spin" : ""}`} />
                </button>
              </div>
            </div>

            {/* Distributors List */}
            {loadingDistributors ? (
              <div className="py-20 text-center text-[#7E9285] space-y-3">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto text-[#66D19E]" />
                <p>Loading distributors directory...</p>
              </div>
            ) : filteredDistributors.length === 0 ? (
              <div className="p-12 text-center rounded-xl bg-[#111F19] border border-[#2A3B31] text-[#7E9285] space-y-2">
                <Store className="w-10 h-10 mx-auto text-[#7E9285]/50" />
                <p className="text-white font-medium">No distributors found</p>
                <p className="text-xs">Try adjusting your search query or status filter.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredDistributors.map((dist) => {
                  const isProcessing = processingDid === dist.did;
                  return (
                    <div
                      key={dist.did}
                      className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                        dist.isActive
                          ? "bg-[#111F19] border-[#2A3B31] hover:border-[#66D19E]/50"
                          : "bg-[#182820]/60 border-rose-900/40 opacity-90"
                      }`}
                    >
                      <div className="space-y-4">
                        {/* Header: Dairy Name + Status Pill */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="text-base font-semibold text-white truncate">
                              {dist.dairyName}
                            </h3>
                            <div className="flex items-center gap-1.5 mt-1 text-xs text-[#7E9285]">
                              <span className="font-mono truncate max-w-[170px]" title={dist.did}>
                                ID: {dist.did}
                              </span>
                              <button
                                type="button"
                                onClick={() => copyToClipboard(dist.did, dist.did)}
                                className="text-[#7E9285] hover:text-[#66D19E] p-0.5"
                                title="Copy Distributor ID"
                              >
                                {copiedId === dist.did ? (
                                  <Check className="w-3 h-3 text-[#66D19E]" />
                                ) : (
                                  <Copy className="w-3 h-3" />
                                )}
                              </button>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium shrink-0 ${
                              dist.isActive
                                ? "bg-emerald-950/70 border border-emerald-500/40 text-emerald-300"
                                : "bg-rose-950/70 border border-rose-500/40 text-rose-300"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                dist.isActive ? "bg-emerald-400 animate-pulse" : "bg-rose-400"
                              }`}
                            />
                            {dist.isActive ? "Active" : "Inactive"}
                          </span>
                        </div>

                        {/* Owner Info */}
                        <div className="p-3 rounded-xl bg-[#182820] border border-[#2A3B31]/60 text-xs space-y-1.5">
                          <div className="text-white font-medium flex items-center gap-2">
                            <Building2 className="w-3.5 h-3.5 text-[#66D19E]" />
                            <span>{dist.user.name || "Owner"}</span>
                          </div>
                          {dist.user.email && (
                            <div className="text-[#B0BDB5] flex items-center gap-2 truncate">
                              <Mail className="w-3.5 h-3.5 text-[#7E9285]" />
                              <a
                                href={`mailto:${dist.user.email}`}
                                className="hover:underline truncate"
                              >
                                {dist.user.email}
                              </a>
                            </div>
                          )}
                          {dist.user.phoneNumber && (
                            <div className="text-[#B0BDB5] flex items-center gap-2">
                              <Phone className="w-3.5 h-3.5 text-[#7E9285]" />
                              <a
                                href={`tel:${dist.user.phoneNumber}`}
                                className="hover:underline"
                              >
                                {dist.user.phoneNumber}
                              </a>
                            </div>
                          )}
                        </div>

                        {/* Customer Count Badge */}
                        <div className="flex items-center justify-between text-xs pt-1">
                          <span className="text-[#B0BDB5]">Associated Customers:</span>
                          <button
                            type="button"
                            onClick={() => filterByDistributor(dist.did, dist.dairyName)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#20342A] hover:bg-[#2E8B57]/30 text-white transition-colors"
                            title="View and filter customers for this distributor"
                          >
                            <Users className="w-3 h-3 text-[#66D19E]" />
                            <span className="font-semibold">{dist.customerCount}</span>
                            <span className="text-[#7E9285]">
                              ({dist.activeCustomerCount} active)
                            </span>
                            <ArrowRight className="w-3 h-3 text-[#66D19E] ml-0.5" />
                          </button>
                        </div>

                        <PlanBadge plan={dist.plan} />
                      </div>

                      {/* Action Footer */}
                      <div className="mt-5 pt-4 border-t border-[#2A3B31] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => filterByDistributor(dist.did, dist.dairyName)}
                          className="text-xs text-[#66D19E] hover:underline flex items-center gap-1"
                        >
                          <span>Filter Customers</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setPlanFor(dist)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#20342A] hover:bg-[#2E8B57]/40 border border-[#2A3B31] text-white"
                        >
                          Manage Plan
                        </button>

                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() =>
                            setConfirmDialog({
                              distributor: dist,
                              targetStatus: !dist.isActive,
                            })
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            dist.isActive
                              ? "bg-rose-950/60 hover:bg-rose-900 border border-rose-800/60 text-rose-200"
                              : "bg-[#166534]/60 hover:bg-[#166534] border border-[#22c55e]/40 text-emerald-200"
                          } ${isProcessing ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                          <Power className={`w-3.5 h-3.5 ${isProcessing ? "animate-spin" : ""}`} />
                          <span>
                            {isProcessing
                              ? "Updating..."
                              : dist.isActive
                              ? "Make Inactive"
                              : "Make Active"}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CUSTOMERS VIEW & DISTRIBUTOR FILTER */}
        {activeTab === "customers" && (
          <div className="space-y-6">
            {/* Filter Controls Box */}
            <div className="p-5 rounded-2xl bg-[#111F19] border border-[#2A3B31] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white font-semibold text-sm">
                  <SlidersHorizontal className="w-4 h-4 text-[#66D19E]" />
                  <span>Filter Customers by Distributor ID or Name</span>
                </div>

                {(selectedDistributorId || selectedDistributorNameQuery || customerSearch || customerStatusFilter !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDistributorId("");
                      setSelectedDistributorNameQuery("");
                      setCustomerSearch("");
                      setCustomerStatusFilter("all");
                    }}
                    className="text-xs text-[#66D19E] hover:underline flex items-center gap-1"
                  >
                    <span>Clear All Filters</span>
                    <XCircle className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* 1. Select from Distributor Dropdown */}
                <div>
                  <label className="block text-xs font-medium text-[#B0BDB5] mb-1">
                    Select Distributor:
                  </label>
                  <select
                    value={selectedDistributorId}
                    onChange={(e) => {
                      setSelectedDistributorId(e.target.value);
                      if (e.target.value) {
                        setSelectedDistributorNameQuery("");
                      }
                    }}
                    className="w-full px-3 py-2 bg-[#182820] border border-[#2A3B31] rounded-lg text-sm text-white focus:outline-none focus:border-[#66D19E]"
                  >
                    <option value="">All Distributors ({distributors.length})</option>
                    {distributors.map((d) => (
                      <option key={d.did} value={d.did}>
                        {d.dairyName} {!d.isActive ? "(Inactive)" : ""}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 2. Type Distributor ID or Name search */}
                <div>
                  <label className="block text-xs font-medium text-[#B0BDB5] mb-1">
                    Or Distributor ID / Name:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Amul or dist-uuid..."
                    value={selectedDistributorNameQuery}
                    onChange={(e) => {
                      setSelectedDistributorNameQuery(e.target.value);
                      if (e.target.value) {
                        setSelectedDistributorId("");
                      }
                    }}
                    className="w-full px-3 py-2 bg-[#182820] border border-[#2A3B31] rounded-lg text-sm text-white placeholder-[#7E9285] focus:outline-none focus:border-[#66D19E]"
                  />
                </div>

                {/* 3. Search Customer Name/Number */}
                <div>
                  <label className="block text-xs font-medium text-[#B0BDB5] mb-1">
                    Customer Search:
                  </label>
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#7E9285]" />
                    <input
                      type="text"
                      placeholder="Name, unique #, phone..."
                      value={customerSearch}
                      onChange={(e) => setCustomerSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-[#182820] border border-[#2A3B31] rounded-lg text-sm text-white placeholder-[#7E9285] focus:outline-none focus:border-[#66D19E]"
                    />
                  </div>
                </div>

                {/* 4. Customer Status Filter */}
                <div>
                  <label className="block text-xs font-medium text-[#B0BDB5] mb-1">
                    Customer Status:
                  </label>
                  <select
                    value={customerStatusFilter}
                    onChange={(e) => setCustomerStatusFilter(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#182820] border border-[#2A3B31] rounded-lg text-sm text-white focus:outline-none focus:border-[#66D19E]"
                  >
                    <option value="all">All Customer Statuses</option>
                    <option value="active">Active Only</option>
                    <option value="inactive">Inactive Only</option>
                  </select>
                </div>
              </div>

              {/* Active Filter Pill Bar */}
              {(selectedDistributorId || selectedDistributorNameQuery) && (
                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[#B0BDB5]">Active Distributor Filter:</span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#166534]/40 border border-[#22c55e]/30 text-emerald-200">
                    <Store className="w-3 h-3 text-[#66D19E]" />
                    <span>
                      {selectedDistributorId
                        ? distributors.find((d) => d.did === selectedDistributorId)?.dairyName || selectedDistributorId
                        : selectedDistributorNameQuery}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDistributorId("");
                        setSelectedDistributorNameQuery("");
                      }}
                      className="hover:text-white ml-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                    </button>
                  </span>
                </div>
              )}
            </div>

            {/* Customers Table / Grid */}
            <div className="rounded-2xl bg-[#111F19] border border-[#2A3B31] overflow-hidden">
              <div className="p-4 border-b border-[#2A3B31] flex items-center justify-between">
                <div className="text-sm font-semibold text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#66D19E]" />
                  <span>Matching Customers ({customers.length})</span>
                </div>

                <button
                  type="button"
                  onClick={fetchCustomers}
                  disabled={loadingCustomers}
                  className="p-1.5 bg-[#182820] border border-[#2A3B31] rounded-lg text-[#B0BDB5] hover:text-white transition-colors"
                  title="Refresh Customers"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingCustomers ? "animate-spin" : ""}`} />
                </button>
              </div>

              {loadingCustomers ? (
                <div className="py-20 text-center text-[#7E9285] space-y-3">
                  <RefreshCw className="w-8 h-8 animate-spin mx-auto text-[#66D19E]" />
                  <p>Filtering customers across distributors...</p>
                </div>
              ) : customers.length === 0 ? (
                <div className="py-16 text-center text-[#7E9285] space-y-2">
                  <Users className="w-10 h-10 mx-auto text-[#7E9285]/50" />
                  <p className="text-white font-medium">No customers found</p>
                  <p className="text-xs">Try selecting a different distributor or adjusting the filters.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#182820] text-[#B0BDB5] text-xs uppercase tracking-wider">
                      <tr>
                        <th className="py-3 px-4">#</th>
                        <th className="py-3 px-4">Customer Name</th>
                        <th className="py-3 px-4">Distributor</th>
                        <th className="py-3 px-4">Phone Number</th>
                        <th className="py-3 px-4 text-right">Liters / Rate</th>
                        <th className="py-3 px-4 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2A3B31]/60">
                      {customers.map((c) => (
                        <tr key={c.cid} className="hover:bg-[#182820]/50 transition-colors">
                          <td className="py-3 px-4 font-mono text-xs text-[#7E9285]">
                            #{c.uniqueNumber}
                          </td>
                          <td className="py-3 px-4 font-medium text-white">
                            {c.name}
                          </td>
                          <td className="py-3 px-4">
                            <div className="space-y-0.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedDistributorId(c.distributor.did);
                                  setSelectedDistributorNameQuery("");
                                }}
                                className="font-semibold text-emerald-300 hover:underline text-xs flex items-center gap-1"
                                title="Click to filter by this distributor"
                              >
                                <Store className="w-3 h-3 shrink-0" />
                                <span>{c.distributor.dairyName}</span>
                              </button>
                              <div className="text-[11px] font-mono text-[#7E9285]">
                                {c.distributor.did ? `ID: ${c.distributor.did.slice(0, 8)}...` : ""}
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-[#B0BDB5] text-xs">
                            {c.phoneNumber ? (
                              <a
                                href={`https://wa.me/91${c.phoneNumber.replace(/\D/g, "")}`}
                                target="_blank"
                                rel="noreferrer"
                                className="hover:text-emerald-400 font-mono"
                              >
                                {c.phoneNumber}
                              </a>
                            ) : (
                              <span className="text-[#7E9285]">None</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right text-xs">
                            <span className="font-medium text-white">{c.liters.toFixed(1)} L</span>
                            <span className="text-[#7E9285] ml-1">@ ₹{c.price.toFixed(2)}</span>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                c.isActive
                                  ? "bg-emerald-950/70 text-emerald-300 border border-emerald-500/30"
                                  : "bg-rose-950/70 text-rose-300 border border-rose-500/30"
                              }`}
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${
                                  c.isActive ? "bg-emerald-400" : "bg-rose-400"
                                }`}
                              />
                              {c.isActive ? "Active" : "Inactive"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
