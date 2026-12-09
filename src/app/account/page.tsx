"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LogOut, Package, Save, User, CheckCircle2 } from "lucide-react";
import type { OrderRecord } from "@/db/schema";
import { RevealUp, RevealLeft, RevealRight } from "@/components/MotionPrimitives";

interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  defaultAddress: string | null;
  city: string | null;
  state: string | null;
  pinCode: string | null;
}

export default function AccountPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [profileMsg, setProfileMsg] = useState<string | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  const loadAccount = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      setUser(data.user || null);
      setOrders(data.orders || []);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccount();
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    setAuthError(null);

    try {
      const endpoint =
        mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          mode === "login"
            ? { email, password }
            : { name, email, phone, password }
        ),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed.");
      } else {
        await loadAccount();
      }
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setOrders([]);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    setProfileMsg(null);
    try {
      const res = await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      const data = await res.json();
      if (res.ok && data.user) {
        setUser(data.user);
        setProfileMsg("Delivery profile updated successfully.");
      }
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="bg-[#E0F5EA]">
      <section className="border-b border-[#D1FAE5] bg-gradient-to-br from-[#022C22] via-[#064E3B] to-[#047857] py-12 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              SANWAY Customer Portal
            </span>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#ECFDF5] sm:text-5xl">
              My Account
            </h1>
          </RevealUp>
          {user && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D1FAE5] bg-white px-4 py-2.5 text-xs font-semibold text-[#6EE7B7] hover:border-[#F97316] hover:text-[#EA580C] transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {loading ? (
          <div className="h-64 rounded-3xl skeleton-shimmer" />
        ) : !user ? (
          <RevealUp>
            <div className="mx-auto max-w-md rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7]/70 p-6 sm:p-8 shadow-sm">
              <div className="flex rounded-xl border border-[#D1FAE5] bg-white p-1">
                <button
                  type="button"
                  onClick={() => {
                    setMode("login");
                    setAuthError(null);
                  }}
                  className={`flex-1 rounded-lg py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    mode === "login"
                      ? "bg-[#047857] text-white shadow-2xs"
                      : "text-[#5B6B64] hover:text-[#047857]"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("register");
                    setAuthError(null);
                  }}
                  className={`flex-1 rounded-lg py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    mode === "register"
                      ? "bg-[#F97316] text-white shadow-2xs"
                      : "text-[#5B6B64] hover:text-[#EA580C]"
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleAuth} className="mt-6 space-y-4">
                {authError && (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                    {authError}
                  </p>
                )}
                {mode === "register" && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-[#111C18]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111C18]">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                      />
                    </div>
                  </>
                )}
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authBusy}
                  className={`w-full rounded-xl py-3 text-sm font-bold text-white shadow-xs transition-colors disabled:opacity-60 cursor-pointer ${
                    mode === "login"
                      ? "bg-[#047857] hover:bg-[#064E3B]"
                      : "bg-[#F97316] hover:bg-[#EA580C]"
                  }`}
                >
                  {authBusy
                    ? "Please wait..."
                    : mode === "login"
                    ? "Sign In"
                    : "Create SANWAY Account"}
                </button>
              </form>
            </div>
          </RevealUp>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Profile & Address */}
            <RevealLeft className="lg:col-span-5">
              <form
                onSubmit={handleSaveProfile}
                className="rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7]/60 p-6 sm:p-7"
              >
                <div className="flex items-center gap-2.5 border-b border-[#D1FAE5] pb-4">
                  <User className="h-5 w-5 text-[#F97316]" />
                  <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                    Profile & Default Address
                  </h2>
                </div>

                {profileMsg && (
                  <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
                    <CheckCircle2 className="h-4 w-4 text-[#047857]" />
                    <span>{profileMsg}</span>
                  </p>
                )}

                <div className="mt-4 space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#111C18]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={user.name}
                      onChange={(e) =>
                        setUser({ ...user, name: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111C18]">
                      Email
                    </label>
                    <input
                      type="email"
                      disabled
                      value={user.email}
                      className="mt-1 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7] px-3.5 py-2.5 text-sm text-[#5B6B64]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111C18]">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      value={user.phone || ""}
                      onChange={(e) =>
                        setUser({ ...user, phone: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111C18]">
                      Saved Delivery Address
                    </label>
                    <textarea
                      rows={2}
                      value={user.defaultAddress || ""}
                      onChange={(e) =>
                        setUser({ ...user, defaultAddress: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#D1FAE5] bg-white px-3.5 py-2.5 text-sm focus:border-[#047857] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      placeholder="City"
                      value={user.city || ""}
                      onChange={(e) =>
                        setUser({ ...user, city: e.target.value })
                      }
                      className="rounded-xl border border-[#D1FAE5] bg-white px-3 py-2 text-sm focus:border-[#047857] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={user.state || ""}
                      onChange={(e) =>
                        setUser({ ...user, state: e.target.value })
                      }
                      className="rounded-xl border border-[#D1FAE5] bg-white px-3 py-2 text-sm focus:border-[#047857] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="PIN"
                      value={user.pinCode || ""}
                      onChange={(e) =>
                        setUser({ ...user, pinCode: e.target.value })
                      }
                      className="rounded-xl border border-[#D1FAE5] bg-white px-3 py-2 text-sm focus:border-[#047857] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#047857] px-4 py-3 text-sm font-semibold text-white hover:bg-[#064E3B] cursor-pointer"
                >
                  <Save className="h-4 w-4 text-[#FED7AA]" />
                  <span>{savingProfile ? "Saving..." : "Save Profile"}</span>
                </button>
              </form>
            </RevealLeft>

            {/* Order History */}
            <RevealRight className="lg:col-span-7">
              <div className="rounded-3xl border border-[#D1FAE5] bg-white p-6 sm:p-7">
                <div className="flex items-center gap-2.5 border-b border-[#D1FAE5] pb-4">
                  <Package className="h-5 w-5 text-[#F97316]" />
                  <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                    Order & Proforma History ({orders.length})
                  </h2>
                </div>

                {orders.length === 0 ? (
                  <div className="py-12 text-center text-sm text-[#5B6B64]">
                    You haven’t submitted any orders yet.{" "}
                    <Link
                      href="/shop"
                      className="font-bold text-[#F97316] underline"
                    >
                      Browse SANWAY appliances
                    </Link>
                  </div>
                ) : (
                  <div className="mt-5 space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="rounded-2xl border border-[#D1FAE5] bg-[#F2FBF7]/50 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="text-sm font-bold text-[#064E3B]">
                              {order.orderNumber}
                            </p>
                            <p className="text-xs text-[#5B6B64]">
                              {new Date(order.createdAt).toLocaleDateString(
                                "en-IN"
                              )}{" "}
                              · {order.paymentMethod}
                            </p>
                          </div>
                          <span className="rounded-lg bg-[#FFF7ED] border border-[#FED7AA] px-2.5 py-1 text-xs font-bold text-[#EA580C]">
                            {order.orderStatus.replace(/_/g, " ")}
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-[#111C18]">
                          {order.items
                            .map((i) => `${i.name} (×${i.quantity})`)
                            .join(", ")}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </RevealRight>
          </div>
        )}
      </section>
    </div>
  );
}
