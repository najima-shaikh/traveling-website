import { Compass, Mail, PhoneCall } from "lucide-react";
import { InquiryForm } from "@/components/forms/InquiryForm";

export function TravelInquiryCTA() {
  return (
    <section id="inquire" className="bg-[#F6F0E6] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D96B27]">
              Chapter VIII · Bespoke Concierge
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0F1D2C] sm:text-5xl">
              Begin Crafting Your Indian Journey
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#0F1D2C]/75">
              Share your preferred destinations, dates, and travel rhythm. Our
              specialists prepare a tailored day-by-day quotation with handpicked
              stays and private logistics within 24 hours.
            </p>

            <div className="mt-10 space-y-5 border-t border-[#0F1D2C]/10 pt-8 text-sm text-[#0F1D2C]/80">
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B3B2B]/10 text-[#1B3B2B]">
                  <Compass className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-semibold text-[#0F1D2C]">
                    100% Customisable Itineraries
                  </p>
                  <p className="text-xs text-[#0F1D2C]/65">
                    Every stay, transfer, and pace adapted to your group
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D96B27]/10 text-[#D96B27]">
                  <Mail className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-semibold text-[#0F1D2C]">
                    concierge@exploreindia.in
                  </p>
                  <p className="text-xs text-[#0F1D2C]/65">
                    Direct editorial travel desk
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3A7CA5]/15 text-[#3A7CA5]">
                  <PhoneCall className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-semibold text-[#0F1D2C]">
                    +91 20 2553 8490
                  </p>
                  <p className="text-xs text-[#0F1D2C]/65">
                    Mon – Sat · 9:30 AM – 7:00 PM IST
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
