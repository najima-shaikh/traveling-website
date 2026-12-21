"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { submitInquiryAction, type InquiryFormState } from "@/lib/actions/inquiries";
import { DESTINATIONS_DATA } from "@/data/destinations";

const INITIAL_STATE: InquiryFormState = {
  success: false,
};

interface InquiryFormProps {
  defaultDestination?: string;
  defaultDuration?: string;
}

function resolveDestinationDefault(raw: string): string {
  if (!raw) return "";
  const lower = raw.trim().toLowerCase();
  const match = DESTINATIONS_DATA.find(
    (d) =>
      d.name.toLowerCase() === lower ||
      d.slug.toLowerCase() === lower ||
      d.name.toLowerCase().includes(lower) ||
      lower.includes(d.slug.toLowerCase())
  );
  return match ? match.name : raw;
}

function resolveDurationDefault(raw: string): string {
  if (!raw) return "5 – 6 Days";
  const numMatch = raw.match(/\d+/);
  if (!numMatch) return raw;
  const days = Number(numMatch[0]);
  if (days <= 3) return "2 – 3 Days";
  if (days === 4) return "4 Days";
  if (days <= 6) return "5 – 6 Days";
  if (days <= 10) return "7 – 10 Days";
  return "10+ Days";
}

export function InquiryForm({
  defaultDestination = "",
  defaultDuration = "",
}: InquiryFormProps) {
  const resolvedDestination = resolveDestinationDefault(defaultDestination);
  const resolvedDuration = resolveDurationDefault(defaultDuration);
  const [state, formAction, isPending] = useActionState(
    submitInquiryAction,
    INITIAL_STATE
  );

  if (state.success) {
    return (
      <div className="rounded-3xl border border-[#1B3B2B]/20 bg-white p-8 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1B3B2B]/10 text-[#1B3B2B]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-3xl font-semibold text-[#0F1D2C]">
          Journey Inquiry Received
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#0F1D2C]/75">
          {state.message}
        </p>
        <p className="mt-4 inline-block rounded-full bg-[#F6F0E6] px-4 py-1.5 font-mono text-xs text-[#1B3B2B]">
          Status: Pending Review
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className="rounded-3xl border border-[#0F1D2C]/12 bg-white p-7 shadow-lg sm:p-10"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="full_name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
          >
            Full Name *
          </label>
          <input
            id="full_name"
            name="full_name"
            type="text"
            required
            placeholder="e.g., Aarav Sharma"
            className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-[#F6F0E6]/45 px-4 py-3 text-sm text-[#0F1D2C] outline-none transition-colors focus:border-[#D96B27] focus:bg-white"
          />
          {state.fieldErrors?.full_name?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.full_name[0]}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="aarav@example.com"
            className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-[#F6F0E6]/45 px-4 py-3 text-sm text-[#0F1D2C] outline-none transition-colors focus:border-[#D96B27] focus:bg-white"
          />
          {state.fieldErrors?.email?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91 98765 43210"
            className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-[#F6F0E6]/45 px-4 py-3 text-sm text-[#0F1D2C] outline-none transition-colors focus:border-[#D96B27] focus:bg-white"
          />
          {state.fieldErrors?.phone?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.phone[0]}
            </p>
          )}
        </div>

        {/* Preferred Destination */}
        <div>
          <label
            htmlFor="preferred_destination"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
          >
            Preferred Destination *
          </label>
          <select
            id="preferred_destination"
            name="preferred_destination"
            defaultValue={resolvedDestination}
            required
            className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-[#F6F0E6]/45 px-4 py-3 text-sm text-[#0F1D2C] outline-none transition-colors focus:border-[#D96B27] focus:bg-white"
          >
            <option value="" disabled>
              Select a destination
            </option>
            {DESTINATIONS_DATA.map((d) => (
              <option key={d.slug} value={d.name}>
                {d.name} ({d.region})
              </option>
            ))}
            <option value="Multi-Destination India">Multi-Destination India</option>
          </select>
          {state.fieldErrors?.preferred_destination?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.preferred_destination[0]}
            </p>
          )}
        </div>

        {/* Number of Travellers */}
        <div>
          <label
            htmlFor="travellers_count"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
          >
            Number of Travellers *
          </label>
          <input
            id="travellers_count"
            name="travellers_count"
            type="number"
            min={1}
            max={50}
            defaultValue={2}
            required
            className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-[#F6F0E6]/45 px-4 py-3 text-sm text-[#0F1D2C] outline-none transition-colors focus:border-[#D96B27] focus:bg-white"
          />
          {state.fieldErrors?.travellers_count?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.travellers_count[0]}
            </p>
          )}
        </div>

        {/* Travel Start Date */}
        <div>
          <label
            htmlFor="travel_start_date"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
          >
            Travel Start Date *
          </label>
          <input
            id="travel_start_date"
            name="travel_start_date"
            type="date"
            required
            className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-[#F6F0E6]/45 px-4 py-3 text-sm text-[#0F1D2C] outline-none transition-colors focus:border-[#D96B27] focus:bg-white"
          />
          {state.fieldErrors?.travel_start_date?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.travel_start_date[0]}
            </p>
          )}
        </div>

        {/* Travel Duration */}
        <div>
          <label
            htmlFor="travel_duration"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
          >
            Travel Duration *
          </label>
          <select
            id="travel_duration"
            name="travel_duration"
            defaultValue={resolvedDuration}
            required
            className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-[#F6F0E6]/45 px-4 py-3 text-sm text-[#0F1D2C] outline-none transition-colors focus:border-[#D96B27] focus:bg-white"
          >
            <option value="2 – 3 Days">2 – 3 Days</option>
            <option value="4 Days">4 Days</option>
            <option value="5 – 6 Days">5 – 6 Days</option>
            <option value="7 – 10 Days">7 – 10 Days</option>
            <option value="10+ Days">10+ Days</option>
          </select>
          {state.fieldErrors?.travel_duration?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.travel_duration[0]}
            </p>
          )}
        </div>

        {/* Budget */}
        <div>
          <label
            htmlFor="budget"
            className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
          >
            Estimated Budget (Per Person) *
          </label>
          <select
            id="budget"
            name="budget"
            defaultValue="₹35,000 – ₹60,000"
            required
            className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-[#F6F0E6]/45 px-4 py-3 text-sm text-[#0F1D2C] outline-none transition-colors focus:border-[#D96B27] focus:bg-white"
          >
            <option value="₹15,000 – ₹35,000">₹15,000 – ₹35,000</option>
            <option value="₹35,000 – ₹60,000">₹35,000 – ₹60,000</option>
            <option value="₹60,000 – ₹1,00,000">₹60,000 – ₹1,00,000</option>
            <option value="₹1,00,000+ (Luxury Bespoke)">
              ₹1,00,000+ (Luxury Bespoke)
            </option>
          </select>
          {state.fieldErrors?.budget?.[0] && (
            <p className="mt-1 text-xs text-red-600">
              {state.fieldErrors.budget[0]}
            </p>
          )}
        </div>
      </div>

      {/* Additional Requirements */}
      <div className="mt-5">
        <label
          htmlFor="additional_requirements"
          className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
        >
          Additional Requirements & Travel Style
        </label>
        <textarea
          id="additional_requirements"
          name="additional_requirements"
          rows={3}
          placeholder="Tell us about preferred stays (houseboats, heritage havelis), dietary preferences, celebration notes, or specific sights..."
          className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-[#F6F0E6]/45 px-4 py-3 text-sm text-[#0F1D2C] outline-none transition-colors focus:border-[#D96B27] focus:bg-white"
        />
      </div>

      {state.error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
        >
          {state.error}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1B3B2B] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F0E6] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D96B27] disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <span>Request Bespoke Quotation</span>
            <Send className="h-3.5 w-3.5" />
          </>
        )}
      </button>
    </form>
  );
}
