"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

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
    <section aria-labelledby="newsletter-heading" className="border-t border-sanway-border bg-sanway-pearl py-18 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal from="scale">
          <div className="relative overflow-hidden rounded-3xl border border-sanway-emerald bg-gradient-to-br from-sanway-dark via-sanway-emerald to-sanway-dark px-6 py-12 text-white shadow-2xl sm:px-12 lg:py-16">
            {/* Subtle Tangerine radial accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sanway-tangerine/25 blur-3xl"
            />

            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-sanway-tangerine/20 border border-sanway-tangerine/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-sanway-tangerine-border">
                  <Mail className="h-3.5 w-3.5 text-sanway-tangerine" />
                  <span>SANWAY Dispatch</span>
                </span>
                <h2 id="newsletter-heading" className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                  SANWAY Newsletter
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-sanway-pearl sm:text-base">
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
                    className="flex-1 rounded-xl border border-white/20 bg-white px-4 py-3.5 text-sm text-sanway-ink placeholder:text-sanway-muted shadow-sm focus:border-sanway-tangerine focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-sanway-tangerine px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-sanway-tangerine-hover disabled:opacity-60 cursor-pointer"
                  >
                    <span>{loading ? "Subscribing..." : "Subscribe"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                {message && (
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-sanway-tangerine-border">
                    <CheckCircle2 className="h-4 w-4 text-sanway-tangerine" />
                    <span>{message}</span>
                  </p>
                )}
                {error && (
                  <p className="mt-3 text-xs font-semibold text-sanway-tangerine-border">{error}</p>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
