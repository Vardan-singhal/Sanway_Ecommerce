"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { RevealScale } from "@/components/MotionPrimitives";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to subscribe.");
      } else {
        setMessage(data.message || "Subscribed successfully.");
        setEmail("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="border-t border-[#D1FAE5] bg-[#A7F3D0] py-18 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealScale>
          <div className="relative overflow-hidden rounded-3xl border border-[#047857] bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#064E3B] px-6 py-12 text-white shadow-2xl sm:px-12 lg:py-16">
            {/* Subtle Tangerine radial accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#F97316]/25 blur-3xl"
            />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F97316]/20 border border-[#F97316]/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#FED7AA]">
                  <Mail className="h-3.5 w-3.5 text-[#F97316]" />
                  <span>SANWAY Dispatch</span>
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                  Stay Connected With SANWAY
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#D1FAE5] sm:text-base">
                  Receive new appliance model releases, E-Catalogue updates, seasonal offers, and OEM manufacturing news straight from our Sonipat facility.
                </p>
              </div>

              <div className="lg:col-span-6">
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for SANWAY newsletter"
                    className="flex-1 rounded-xl border border-white/20 bg-white px-4 py-3.5 text-sm text-[#111C18] placeholder:text-[#5B6B64] shadow-sm focus:border-[#F97316] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#EA580C] disabled:opacity-60 cursor-pointer"
                  >
                    <span>{loading ? "Subscribing..." : "Subscribe"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                {message && (
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#FED7AA]">
                    <CheckCircle2 className="h-4 w-4 text-[#F97316]" />
                    <span>{message}</span>
                  </p>
                )}
                {error && (
                  <p className="mt-3 text-xs font-semibold text-[#FED7AA]">{error}</p>
                )}
              </div>
            </div>
          </div>
        </RevealScale>
      </div>
    </section>
  );
}
