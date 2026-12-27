import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { CheckCircle2, Clock3, Mail, MessageCircle, Phone } from "lucide-react";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { customerSignOutAction } from "@/lib/actions/customer";
import type { Inquiry } from "@/types";

export const instant = false;

export default async function CustomerPage() {
  await connection();
  if (!isSupabaseConfigured()) redirect("/customer/login");

  const supabase = await createServerSupabaseClient();
  if (!supabase) redirect("/customer/login");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/customer/login");

  const email = user.email || "";
  const { data } = await supabase
    .from("inquiries")
    .select("*")
    .or(`user_id.eq.${user.id},email.eq.${email}`)
    .order("created_at", { ascending: false });

  const inquiries = (data as Inquiry[]) || [];
  const confirmed = inquiries.filter((inquiry) => inquiry.status === "Confirmed");
  const supportEmail = process.env.TEAM_SUPPORT_EMAIL || "admin@exploreindia.in";
  const whatsappNumber = (process.env.TEAM_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const whatsappLink = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hello Explore India, I would like to discuss my accepted travel request.")}`
    : null;

  return (
    <div className="min-h-screen bg-[#F6F0E6] px-6 pb-16 pt-28">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B27]">Customer Portal</p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#0F1D2C]">My Travel Requests</h1>
            <p className="mt-2 text-sm text-[#0F1D2C]/65">{email}</p>
          </div>
          <form action={customerSignOutAction}>
            <button className="rounded-full border border-[#0F1D2C]/15 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0F1D2C]">
              Sign Out
            </button>
          </form>
        </div>

        {confirmed.length > 0 && (
          <section className="mt-8 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="h-8 w-8 shrink-0 text-emerald-700" />
              <div>
                <h2 className="font-display text-2xl font-semibold text-emerald-950">Request Accepted</h2>
                <p className="mt-2 text-sm text-emerald-900/75">
                  The Explore India team has confirmed {confirmed.length === 1 ? "your request" : `${confirmed.length} of your requests`}. Contact the team to continue planning.
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {whatsappLink && (
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3 text-sm font-bold text-white">
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              )}
              <a href={`mailto:${supportEmail}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-800/20 bg-white px-6 py-3 text-sm font-bold text-emerald-900">
                <Mail className="h-4 w-4" /> Email the Team
              </a>
            </div>
            {!whatsappLink && (
              <p className="mt-4 flex items-center gap-2 text-xs text-emerald-900/70">
                <Phone className="h-3.5 w-3.5" /> WhatsApp number will appear here once the team is configured.
              </p>
            )}
          </section>
        )}

        <section className="mt-8 space-y-4">
          {inquiries.length === 0 ? (
            <div className="rounded-3xl border border-[#0F1D2C]/10 bg-white p-8 text-center">
              <h2 className="font-display text-2xl font-semibold text-[#0F1D2C]">No travel requests yet</h2>
              <p className="mt-2 text-sm text-[#0F1D2C]/65">Submit an inquiry and it will appear in this portal.</p>
              <Link href="/contact" className="mt-5 inline-block rounded-full bg-[#D96B27] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white">
                Submit an Inquiry
              </Link>
            </div>
          ) : inquiries.map((inquiry) => (
            <article key={inquiry.id} className="rounded-3xl border border-[#0F1D2C]/10 bg-white p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#0F1D2C]">{inquiry.preferred_destination}</h2>
                  <p className="mt-1 text-sm text-[#0F1D2C]/65">
                    {inquiry.travel_start_date} · {inquiry.travel_duration} · {inquiry.travellers_count} traveller(s)
                  </p>
                </div>
                <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 text-xs font-bold ${inquiry.status === "Confirmed" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                  {inquiry.status === "Confirmed" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock3 className="h-3.5 w-3.5" />}
                  {inquiry.status === "Confirmed" ? "Accepted" : inquiry.status}
                </span>
              </div>
              {inquiry.admin_notes && (
                <div className="mt-4 rounded-xl bg-[#F6F0E6] px-4 py-3 text-sm text-[#0F1D2C]/75">
                  <strong>Team note:</strong> {inquiry.admin_notes}
                </div>
              )}
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
