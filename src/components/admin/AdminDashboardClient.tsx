"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Compass,
  FileText,
  LogOut,
  Plus,
  Search,
  Send,
  Trash2,
  X,
} from "lucide-react";
import type {
  Inquiry,
  InquiryStatus,
  Quotation,
  QuotationItem,
  QuotationStatus,
} from "@/types";
import {
  adminSignOutAction,
  saveQuotationAction,
  updateInquiryStatusAction,
  updateQuotationStatusAction,
} from "@/lib/actions/admin";
import { cn, formatDate, formatINR } from "@/lib/utils";

const INQUIRY_STATUSES: InquiryStatus[] = [
  "Pending",
  "Contacted",
  "Quotation Sent",
  "Confirmed",
  "Cancelled",
];

const QUOTATION_STATUSES: QuotationStatus[] = [
  "Draft",
  "Sent",
  "Accepted",
  "Declined",
];

interface AdminDashboardClientProps {
  adminEmail: string;
  initialInquiries: Inquiry[];
  initialQuotations: Quotation[];
}

export function AdminDashboardClient({
  adminEmail,
  initialInquiries,
  initialQuotations,
}: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<"inquiries" | "quotations">(
    "inquiries"
  );
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [quotationInquiry, setQuotationInquiry] = useState<Inquiry | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Quotation form state
  const [hotelDetails, setHotelDetails] = useState(
    "Boutique Heritage Stays & Deluxe Rooms (Twin Sharing)"
  );
  const [travelDetails, setTravelDetails] = useState(
    "Private AC Innova Crysta with experienced local chauffeur"
  );
  const [totalPriceInr, setTotalPriceInr] = useState<number>(45000);
  const [terms, setTerms] = useState(
    "30% advance to confirm bookings; balance 15 days prior to travel. Standard cancellation policies apply."
  );
  const [items, setItems] = useState<QuotationItem[]>([
    {
      day_number: 1,
      title: "Arrival & Local Heritage Welcome",
      description:
        "Airport/rail pickup, check-in to boutique property, and evening guided walk.",
      accommodation: "Boutique Heritage Stay",
      meals: "Dinner",
      item_cost_inr: 0,
      sort_order: 0,
    },
  ]);
  const [savingQuote, setSavingQuote] = useState(false);

  const filteredInquiries = useMemo(() => {
    return initialInquiries.filter((inq) => {
      const matchStatus =
        statusFilter === "All" || inq.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        inq.full_name.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.preferred_destination.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [initialInquiries, search, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: initialInquiries.length,
      pending: initialInquiries.filter((i) => i.status === "Pending").length,
      quoted: initialInquiries.filter((i) => i.status === "Quotation Sent")
        .length,
      confirmed: initialInquiries.filter((i) => i.status === "Confirmed")
        .length,
    };
  }, [initialInquiries]);

  async function handleStatusChange(inquiryId: string, status: InquiryStatus) {
    const res = await updateInquiryStatusAction(inquiryId, status);
    if (res.success) {
      setFeedback(`Updated inquiry status to ${status}.`);
    } else {
      setFeedback(res.error || "Failed to update status.");
    }
  }

  async function handleQuotationStatusChange(
    quotationId: string,
    status: QuotationStatus
  ) {
    const res = await updateQuotationStatusAction(quotationId, status);
    if (res.success) {
      setFeedback(`Quotation status updated to ${status}.`);
    } else {
      setFeedback(res.error || "Failed to update quotation.");
    }
  }

  function addDayItem() {
    setItems((prev) => [
      ...prev,
      {
        day_number: prev.length + 1,
        title: `Day ${prev.length + 1} Exploration`,
        description: "",
        accommodation: "",
        meals: "Breakfast",
        item_cost_inr: 0,
        sort_order: prev.length,
      },
    ]);
  }

  function removeDayItem(index: number) {
    setItems((prev) => prev.filter((_, idx) => idx !== index));
  }

  async function handleSaveQuotation(sendEmail: boolean) {
    if (!quotationInquiry) return;
    setSavingQuote(true);
    const res = await saveQuotationAction({
      inquiryId: quotationInquiry.id,
      customerName: quotationInquiry.full_name,
      customerEmail: quotationInquiry.email,
      destination: quotationInquiry.preferred_destination,
      travelDates: `${quotationInquiry.travel_start_date} (${quotationInquiry.travel_duration})`,
      travellersCount: quotationInquiry.travellers_count,
      hotelDetails,
      travelDetails,
      totalPriceInr,
      termsAndConditions: terms,
      items,
      sendEmail,
    });
    setSavingQuote(false);
    setFeedback(res.message || res.error || null);
    if (res.success) {
      setQuotationInquiry(null);
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F0E6] text-[#0F1D2C]">
      {/* Top Admin Header */}
      <header className="border-b border-[#0F1D2C]/10 bg-[#0F1D2C] text-[#F6F0E6]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D96B27] text-white">
              <Compass className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="font-display text-xl font-semibold leading-none">
                Explore India · Admin
              </p>
              <p className="mt-1 text-[11px] text-[#81B3D2]">{adminEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs font-medium text-white/75 hover:text-white"
            >
              View Public Site
            </Link>
            <form action={adminSignOutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        {feedback && (
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-[#1B3B2B]/20 bg-white px-5 py-3.5 text-sm font-medium text-[#1B3B2B] shadow-sm">
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-[#0F1D2C]/50 hover:text-[#0F1D2C]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#0F1D2C]/10 bg-white p-5">
            <p className="text-xs uppercase tracking-wider text-[#0F1D2C]/55">
              Total Inquiries
            </p>
            <p className="mt-2 font-display text-4xl font-semibold">
              {stats.total}
            </p>
          </div>
          <div className="rounded-2xl border border-[#0F1D2C]/10 bg-white p-5">
            <p className="text-xs uppercase tracking-wider text-[#D96B27]">
              Pending Review
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[#D96B27]">
              {stats.pending}
            </p>
          </div>
          <div className="rounded-2xl border border-[#0F1D2C]/10 bg-white p-5">
            <p className="text-xs uppercase tracking-wider text-[#3A7CA5]">
              Quotations Sent
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[#3A7CA5]">
              {stats.quoted}
            </p>
          </div>
          <div className="rounded-2xl border border-[#0F1D2C]/10 bg-white p-5">
            <p className="text-xs uppercase tracking-wider text-[#1B3B2B]">
              Confirmed Trips
            </p>
            <p className="mt-2 font-display text-4xl font-semibold text-[#1B3B2B]">
              {stats.confirmed}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex items-center gap-3 border-b border-[#0F1D2C]/10 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("inquiries")}
            className={cn(
              "rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
              activeTab === "inquiries"
                ? "bg-[#1B3B2B] text-white"
                : "bg-white text-[#0F1D2C]/75 hover:bg-[#EAE0CF]"
            )}
          >
            Customer Inquiries ({initialInquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("quotations")}
            className={cn(
              "rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
              activeTab === "quotations"
                ? "bg-[#1B3B2B] text-white"
                : "bg-white text-[#0F1D2C]/75 hover:bg-[#EAE0CF]"
            )}
          >
            Quotations ({initialQuotations.length})
          </button>
        </div>

        {activeTab === "inquiries" && (
          <div className="mt-6">
            {/* Search & Filter */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full max-w-sm">
                <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#0F1D2C]/45" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by name, email, destination..."
                  className="w-full rounded-full border border-[#0F1D2C]/15 bg-white py-2.5 pr-4 pl-10 text-sm outline-none focus:border-[#D96B27]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {["All", ...INQUIRY_STATUSES].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-xs font-medium",
                      statusFilter === st
                        ? "bg-[#0F1D2C] text-white"
                        : "bg-white text-[#0F1D2C]/75 hover:bg-[#EAE0CF]"
                    )}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Inquiries Table */}
            <div className="mt-6 overflow-x-auto rounded-3xl border border-[#0F1D2C]/10 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#0F1D2C]/10 bg-[#EAE0CF]/45 text-xs uppercase tracking-wider text-[#0F1D2C]/65">
                  <tr>
                    <th className="px-6 py-4">Traveller</th>
                    <th className="px-6 py-4">Destination</th>
                    <th className="px-6 py-4">Dates & Group</th>
                    <th className="px-6 py-4">Budget</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0F1D2C]/10">
                  {filteredInquiries.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-12 text-center text-[#0F1D2C]/60"
                      >
                        No inquiries found matching your criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredInquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-[#F6F0E6]/40">
                        <td className="px-6 py-4">
                          <p className="font-semibold text-[#0F1D2C]">
                            {inq.full_name}
                          </p>
                          <p className="text-xs text-[#0F1D2C]/65">
                            {inq.email} · {inq.phone}
                          </p>
                        </td>
                        <td className="px-6 py-4 font-medium">
                          {inq.preferred_destination}
                        </td>
                        <td className="px-6 py-4 text-xs text-[#0F1D2C]/75">
                          {formatDate(inq.travel_start_date)} ·{" "}
                          {inq.travel_duration}
                          <br />
                          {inq.travellers_count} travellers
                        </td>
                        <td className="px-6 py-4 text-xs font-medium">
                          {inq.budget}
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              handleStatusChange(
                                inq.id,
                                e.target.value as InquiryStatus
                              )
                            }
                            className="rounded-full border border-[#0F1D2C]/15 bg-[#F6F0E6] px-3 py-1 text-xs font-semibold outline-none"
                          >
                            {INQUIRY_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedInquiry(inq)}
                              className="rounded-full border border-[#0F1D2C]/15 px-3 py-1.5 text-xs font-medium hover:bg-[#EAE0CF]"
                            >
                              Details
                            </button>
                            <button
                              type="button"
                              onClick={() => setQuotationInquiry(inq)}
                              className="inline-flex items-center gap-1 rounded-full bg-[#D96B27] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1B3B2B]"
                            >
                              <FileText className="h-3.5 w-3.5" />
                              <span>Quote</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "quotations" && (
          <div className="mt-6 overflow-x-auto rounded-3xl border border-[#0F1D2C]/10 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#0F1D2C]/10 bg-[#EAE0CF]/45 text-xs uppercase tracking-wider text-[#0F1D2C]/65">
                <tr>
                  <th className="px-6 py-4">Quotation #</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Destination</th>
                  <th className="px-6 py-4">Total Estimate</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0F1D2C]/10">
                {initialQuotations.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-[#0F1D2C]/60"
                    >
                      No quotations created yet. Click &ldquo;Quote&rdquo; on
                      any inquiry to build one.
                    </td>
                  </tr>
                ) : (
                  initialQuotations.map((q) => (
                    <tr key={q.id}>
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-[#D96B27]">
                        {q.quotation_number}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold">{q.customer_name}</p>
                        <p className="text-xs text-[#0F1D2C]/65">
                          {q.customer_email}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-xs">
                        {q.destination}
                        <br />
                        <span className="text-[#0F1D2C]/60">
                          {q.travel_dates}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-semibold text-[#1B3B2B]">
                        {formatINR(Number(q.total_price_inr))}
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={q.status}
                          onChange={(e) =>
                            handleQuotationStatusChange(
                              q.id,
                              e.target.value as QuotationStatus
                            )
                          }
                          className="rounded-full border border-[#0F1D2C]/15 bg-[#F6F0E6] px-3 py-1 text-xs font-semibold outline-none"
                        >
                          {QUOTATION_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Inquiry Details Modal */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-3xl font-semibold">
                {selectedInquiry.full_name}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="rounded-full p-1.5 hover:bg-[#F6F0E6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 space-y-3 text-sm">
              <p>
                <strong>Email:</strong> {selectedInquiry.email}
              </p>
              <p>
                <strong>Phone:</strong> {selectedInquiry.phone}
              </p>
              <p>
                <strong>Destination:</strong>{" "}
                {selectedInquiry.preferred_destination}
              </p>
              <p>
                <strong>Start Date:</strong>{" "}
                {formatDate(selectedInquiry.travel_start_date)} (
                {selectedInquiry.travel_duration})
              </p>
              <p>
                <strong>Travellers:</strong> {selectedInquiry.travellers_count}
              </p>
              <p>
                <strong>Budget:</strong> {selectedInquiry.budget}
              </p>
              <p>
                <strong>Requirements:</strong>{" "}
                {selectedInquiry.additional_requirements || "None specified"}
              </p>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  const target = selectedInquiry;
                  setSelectedInquiry(null);
                  setQuotationInquiry(target);
                }}
                className="rounded-full bg-[#D96B27] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Create Custom Quotation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quotation Builder Modal */}
      {quotationInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-xs">
          <div className="my-8 w-full max-w-3xl rounded-3xl bg-[#F6F0E6] p-7 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-[#0F1D2C]/10 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#D96B27]">
                  Custom Quotation Builder
                </p>
                <h3 className="font-display text-3xl font-semibold">
                  {quotationInquiry.full_name} —{" "}
                  {quotationInquiry.preferred_destination}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuotationInquiry(null)}
                className="rounded-full p-2 hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/70">
                    Hotel & Stay Details
                  </label>
                  <input
                    type="text"
                    value={hotelDetails}
                    onChange={(e) => setHotelDetails(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/70">
                    Transport & Travel Details
                  </label>
                  <input
                    type="text"
                    value={travelDetails}
                    onChange={(e) => setTravelDetails(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              {/* Day-Wise Itinerary Items */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/70">
                    Day-Wise Itinerary
                  </label>
                  <button
                    type="button"
                    onClick={addDayItem}
                    className="inline-flex items-center gap-1 rounded-full bg-[#1B3B2B] px-3 py-1 text-xs font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Day</span>
                  </button>
                </div>

                <div className="mt-3 max-h-60 space-y-3 overflow-y-auto pr-1">
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[#0F1D2C]/10 bg-white p-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs font-semibold text-[#D96B27]">
                          Day {item.day_number}
                        </span>
                        {items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeDayItem(idx)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => {
                            const copy = [...items];
                            copy[idx].title = e.target.value;
                            setItems(copy);
                          }}
                          placeholder="Day title"
                          className="rounded-lg border border-[#0F1D2C]/15 px-3 py-2 text-xs"
                        />
                        <input
                          type="text"
                          value={item.accommodation}
                          onChange={(e) => {
                            const copy = [...items];
                            copy[idx].accommodation = e.target.value;
                            setItems(copy);
                          }}
                          placeholder="Accommodation"
                          className="rounded-lg border border-[#0F1D2C]/15 px-3 py-2 text-xs"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={(e) => {
                          const copy = [...items];
                          copy[idx].description = e.target.value;
                          setItems(copy);
                        }}
                        placeholder="Day itinerary description"
                        className="mt-2 w-full rounded-lg border border-[#0F1D2C]/15 px-3 py-2 text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/70">
                    Total Estimated Price (INR)
                  </label>
                  <input
                    type="number"
                    value={totalPriceInr}
                    onChange={(e) => setTotalPriceInr(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-2.5 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/70">
                    Terms & Conditions
                  </label>
                  <input
                    type="text"
                    value={terms}
                    onChange={(e) => setTerms(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="flex flex-wrap justify-end gap-3 border-t border-[#0F1D2C]/10 pt-5">
                <button
                  type="button"
                  disabled={savingQuote}
                  onClick={() => handleSaveQuotation(false)}
                  className="rounded-full border border-[#0F1D2C]/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F1D2C] hover:bg-[#EAE0CF]"
                >
                  Save as Draft
                </button>
                <button
                  type="button"
                  disabled={savingQuote}
                  onClick={() => handleSaveQuotation(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D96B27] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1B3B2B]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>
                    {savingQuote ? "Sending..." : "Save & Send Quotation"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
