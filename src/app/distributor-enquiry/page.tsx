"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Factory,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { SANWAY_BRAND } from "@/data/brand";
import { RevealUp, RevealLeft, RevealRight } from "@/components/MotionPrimitives";

function DistributorFormInner() {
  const searchParams = useSearchParams();
  const initialModel = searchParams.get("model") || "";

  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cityState, setCityState] = useState("");
  const [productInterest, setProductInterest] = useState(
    initialModel || "Mixer Grinders (OEM / Distribution)"
  );
  const [estimatedVolume, setEstimatedVolume] = useState("100 - 500 Units");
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
          type: "DISTRIBUTOR_OEM",
          name,
          companyName,
          phone,
          email,
          cityState,
          productInterest,
          estimatedVolume,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit enquiry.");
      } else {
        setSuccessMsg(
          `Enquiry #${data.inquiryId} recorded! Our OEM & Distributor Desk will connect with you shortly.`
        );
        setName("");
        setCompanyName("");
        setPhone("");
        setEmail("");
        setCityState("");
        setMessage("");
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const openWhatsApp = () => {
    const text = `Hello SANWAY!%0AName: ${encodeURIComponent(
      name || "Partner"
    )}%0ABusiness: ${encodeURIComponent(
      companyName || "-"
    )}%0APhone: ${encodeURIComponent(phone || "-")}%0AInterest: ${encodeURIComponent(
      productInterest
    )}%0AMessage: ${encodeURIComponent(message || "Distributor / OEM Enquiry")}`;
    window.open(
      `https://api.whatsapp.com/send?phone=${SANWAY_BRAND.contact.whatsappNumber}&text=${text}`,
      "_blank"
    );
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#34D399]/30 bg-[#065F46] px-3.5 py-1.5 text-xs font-bold text-[#FDBA74] shadow-2xs">
              <Factory className="h-3.5 w-3.5 text-[#FDBA74]" />
              <span>B2B & OEM Manufacturing Desk</span>
            </div>
            <h1 className="mt-4 font-display text-4xl font-semibold text-[#ECFDF5] sm:text-5xl lg:text-6xl">
              Distributor & OEM Partnership Enquiry
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A7F3D0] sm:text-base">
              SANWAY (MRP Home Appliances Pvt. Ltd.) partners with regional distributors, retail chains, and private-label appliance brands across India for custom OEM production and wholesale supply.
            </p>
          </RevealUp>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Details Sidebar */}
          <RevealLeft className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-[#D1FAE5] bg-[#F2FBF7] p-7 sm:p-8 shadow-xs">
              <h2 className="font-display text-2xl font-semibold text-[#064E3B]">
                Factory & OEM Contact
              </h2>
              <ul className="mt-6 space-y-5 text-sm text-[#111C18]">
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#F97316]" />
                  <div>
                    <p className="font-semibold text-[#064E3B]">Our Address</p>
                    <p className="text-xs text-[#5B6B64] mt-0.5">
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
                      className="text-xs font-medium text-[#111C18] hover:text-[#047857] mt-0.5 block"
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
                      className="text-xs font-medium text-[#111C18] hover:text-[#047857] mt-0.5 block break-all"
                    >
                      {SANWAY_BRAND.contact.email}
                    </a>
                  </div>
                </li>
              </ul>

              <button
                type="button"
                onClick={openWhatsApp}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-[#047857] bg-white px-4 py-3 text-xs font-bold text-[#047857] transition-all hover:bg-[#047857] hover:text-white cursor-pointer shadow-2xs"
              >
                <MessageSquare className="h-4 w-4 text-[#F97316]" />
                <span>Direct WhatsApp OEM Desk</span>
              </button>
            </div>
          </RevealLeft>

          {/* Enquiry Form */}
          <RevealRight className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#D1FAE5] bg-white p-7 sm:p-10 shadow-xs"
            >
              <h2 className="font-display text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                Submit Business / OEM Specification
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
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Company / Brand / Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Organization name"
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Business Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="partner@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    City & State
                  </label>
                  <input
                    type="text"
                    value={cityState}
                    onChange={(e) => setCityState(e.target.value)}
                    placeholder="e.g., Delhi NCR / Jaipur, Rajasthan"
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Estimated Batch / Monthly Volume
                  </label>
                  <select
                    value={estimatedVolume}
                    onChange={(e) => setEstimatedVolume(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  >
                    <option>50 - 100 Units (Pilot / Regional)</option>
                    <option>100 - 500 Units</option>
                    <option>500 - 2,000 Units</option>
                    <option>2,000+ Units (Large OEM Run)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Product Category / Model of Interest
                  </label>
                  <input
                    type="text"
                    value={productInterest}
                    onChange={(e) => setProductInterest(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D1FAE5] bg-[#F2FBF7]/40 px-4 py-3 text-sm focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#111C18]">
                    Requirements & Customization Notes *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share target models, OEM branding/colourway needs, or regional distribution territories..."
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
                <span>
                  {loading
                    ? "Submitting..."
                    : "Submit OEM / Distributor Enquiry"}
                </span>
              </button>
            </form>
          </RevealRight>
        </div>
      </section>
    </div>
  );
}

export default function DistributorEnquiryPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="h-80 rounded-3xl skeleton-shimmer" />
        </div>
      }
    >
      <DistributorFormInner />
    </Suspense>
  );
}
