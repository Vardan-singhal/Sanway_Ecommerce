"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { SANWAY_BRAND } from "@/data/brand";
import { RevealUp, RevealLeft, RevealRight } from "@/components/MotionPrimitives";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "CONTACT",
          name,
          email,
          phone,
          companyName,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Failed to send message.");
      } else {
        setSuccessMsg(data.message);
        setName("");
        setEmail("");
        setPhone("");
        setCompanyName("");
        setMessage("");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#E0F5EA]">
      <section className="relative overflow-hidden border-b border-[#D1FAE5] bg-gradient-to-br from-[#022C22] via-[#064E3B] to-[#047857] py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#34D399]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealUp>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FDBA74]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              Customer & Factory Support
            </span>
            <h1 className="mt-3 font-display text-4xl font-semibold text-[#ECFDF5] sm:text-5xl lg:text-6xl">
              Contact Us
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-[#A7F3D0] sm:text-base">
              Reach our Sonipat manufacturing unit for product support, spare jars, order assistance, or OEM inquiries.
            </p>
          </RevealUp>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <RevealLeft className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7] p-7 sm:p-8 shadow-xs">
              <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                {SANWAY_BRAND.legalName}
              </h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#F97316]" />
                  <div>
                    <p className="font-semibold text-[#064E3B]">Our Address</p>
                    <p className="text-[#5B6B64] mt-0.5">
                      {SANWAY_BRAND.contact.address}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#F97316]" />
                  <div>
                    <p className="font-semibold text-[#064E3B]">Phone Number</p>
                    <a
                      href={SANWAY_BRAND.contact.phoneHref}
                      className="font-medium text-[#111C18] hover:text-[#047857] mt-0.5 block"
                    >
                      {SANWAY_BRAND.contact.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#F97316]" />
                  <div>
                    <p className="font-semibold text-[#064E3B]">Email</p>
                    <a
                      href={`mailto:${SANWAY_BRAND.contact.email}`}
                      className="font-medium text-[#111C18] hover:text-[#047857] mt-0.5 block break-all"
                    >
                      {SANWAY_BRAND.contact.email}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-8 border-t border-[#D1FAE5] pt-5 text-xs text-[#5B6B64]">
                Looking for bulk OEM manufacturing or regional dealership?{" "}
                <Link
                  href="/distributor-enquiry"
                  className="font-bold text-[#EA580C] underline"
                >
                  Visit our Distributor Enquiry Desk →
                </Link>
              </div>
            </div>
          </RevealLeft>

          <RevealRight className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#D1FAE5] bg-white p-7 sm:p-10 shadow-xs"
            >
              <h2 className="font-display text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                Send Us a Message
              </h2>

              {successMsg && (
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#047857] bg-[#F2FBF7] px-4 py-3.5 text-sm font-medium text-[#064E3B]">
                  <CheckCircle2 className="h-5 w-5 text-[#047857] shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}
              {errorMsg && (
                <p className="mt-5 text-sm font-semibold text-red-700">
                  {errorMsg}
                </p>
              )}

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Business / City (Optional)
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-7 py-4 text-sm font-bold text-white shadow-sm hover:bg-[#EA580C] hover:shadow-md disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>{loading ? "Sending..." : "Send Message"}</span>
              </button>
            </form>
          </RevealRight>
        </div>
      </section>
    </div>
  );
}
