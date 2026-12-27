"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Resend } from "resend";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { InquiryStatus, QuotationItem, QuotationStatus } from "@/types";

export async function requireAdminSession() {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase is not configured.", supabase: null, user: null };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { error: "Could not initialize Supabase client.", supabase: null, user: null };
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: "Unauthorized", supabase: null, user: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, full_name, email")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile || profile.role !== "admin") {
    return { error: "Forbidden: Admin privileges required.", supabase: null, user: null };
  }

  return { error: null, supabase, user, profile };
}

export async function adminSignInAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  if (!isSupabaseConfigured()) {
    return {
      error: "Supabase environment variables are not configured in .env.local.",
    };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { error: "Failed to connect to Supabase." };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { error: error?.message || "Invalid login credentials." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .maybeSingle();

  if (!profile || profile.role !== "admin") {
    await supabase.auth.signOut();
    return { error: "Access denied. This account does not have admin privileges." };
  }

  redirect("/admin");
}

export async function adminSignOutAction() {
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function updateInquiryStatusAction(
  inquiryId: string,
  status: InquiryStatus,
  adminNotes?: string
) {
  const { error: authErr, supabase } = await requireAdminSession();
  if (authErr || !supabase) {
    return { success: false, error: authErr ?? "Unauthorized" };
  }

  const payload: { status: InquiryStatus; admin_notes?: string } = { status };
  if (typeof adminNotes === "string") {
    payload.admin_notes = adminNotes;
  }

  const { error } = await supabase.from("inquiries").update(payload).eq("id", inquiryId);
  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/admin");
  return { success: true };
}

export async function saveQuotationAction(input: {
  inquiryId: string;
  customerName: string;
  customerEmail: string;
  destination: string;
  travelDates: string;
  travellersCount: number;
  hotelDetails: string;
  travelDetails: string;
  totalPriceInr: number;
  termsAndConditions: string;
  items: QuotationItem[];
  sendEmail: boolean;
}) {
  const { error: authErr, supabase, user } = await requireAdminSession();
  if (authErr || !supabase || !user) {
    return { success: false, error: authErr ?? "Unauthorized" };
  }

  const quotationNumber = `EI-${new Date().getFullYear()}-${Math.floor(
    1000 + Math.random() * 9000
  )}`;
  const status: QuotationStatus = input.sendEmail ? "Sent" : "Draft";

  const { data: quotation, error: qError } = await supabase
    .from("quotations")
    .insert({
      inquiry_id: input.inquiryId,
      quotation_number: quotationNumber,
      customer_name: input.customerName,
      customer_email: input.customerEmail,
      destination: input.destination,
      travel_dates: input.travelDates,
      travellers_count: input.travellersCount,
      hotel_details: input.hotelDetails,
      travel_details: input.travelDetails,
      total_price_inr: input.totalPriceInr,
      terms_and_conditions: input.termsAndConditions,
      status,
      sent_at: input.sendEmail ? new Date().toISOString() : null,
      created_by: user.id,
    })
    .select("*")
    .single();

  if (qError || !quotation) {
    return { success: false, error: qError?.message || "Failed to save quotation." };
  }

  if (input.items.length > 0) {
    const itemsPayload = input.items.map((item, idx) => ({
      quotation_id: quotation.id,
      day_number: item.day_number,
      title: item.title,
      description: item.description,
      accommodation: item.accommodation,
      meals: item.meals,
      item_cost_inr: item.item_cost_inr || 0,
      sort_order: idx,
    }));

    const { error: itemsError } = await supabase
      .from("quotation_items")
      .insert(itemsPayload);

    if (itemsError) {
      return { success: false, error: itemsError.message };
    }
  }

  let emailNotice = "";
  if (input.sendEmail) {
    const { error: statusError } = await supabase
      .from("inquiries")
      .update({ status: "Quotation Sent" })
      .eq("id", input.inquiryId)
      .in("status", ["Pending", "Contacted"]);
    if (statusError) {
      return {
        success: false,
        error: `Quotation was saved, but inquiry status could not be updated: ${statusError.message}`,
      };
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey && !resendKey.includes("your_resend")) {
      try {
        const resend = new Resend(resendKey);
        const fromAddress =
          process.env.EMAIL_FROM || "Explore India <onboarding@resend.dev>";

        const itineraryHtml = input.items
          .map(
            (day) =>
              `<div style="margin-bottom:12px;padding:12px;border-left:3px solid #D96B27;background:#F6F0E6;">
                <strong>Day ${day.day_number}: ${day.title}</strong><br/>
                <span style="color:#333;">${day.description}</span><br/>
                <small style="color:#555;">Stay: ${day.accommodation || "Boutique Stay"} · Meals: ${day.meals || "Breakfast"}</small>
              </div>`
          )
          .join("");

        await resend.emails.send({
          from: fromAddress,
          to: input.customerEmail,
          subject: `Your Custom Explore India Quotation (${quotationNumber}) — ${input.destination}`,
          html: `
            <div style="font-family:Georgia,serif;color:#0F1D2C;max-width:640px;margin:0 auto;padding:24px;">
              <h1 style="color:#1B3B2B;margin-bottom:4px;">Explore India</h1>
              <p style="color:#D96B27;font-size:13px;letter-spacing:1px;text-transform:uppercase;">Bespoke Journey Quotation · ${quotationNumber}</p>
              <p>Dear ${input.customerName},</p>
              <p>Thank you for planning your journey to <strong>${input.destination}</strong> (${input.travelDates}, ${input.travellersCount} travellers). Please find your curated itinerary and estimate below:</p>
              <h3 style="color:#1B3B2B;">Day-Wise Itinerary</h3>
              ${itineraryHtml}
              <p><strong>Accommodation & Travel:</strong><br/>${input.hotelDetails || ""}<br/>${input.travelDetails || ""}</p>
              <p style="font-size:18px;color:#1B3B2B;"><strong>Total Estimated Investment: ₹${input.totalPriceInr.toLocaleString("en-IN")}</strong></p>
              <p style="font-size:12px;color:#555;"><strong>Terms & Conditions:</strong> ${input.termsAndConditions}</p>
            </div>
          `,
        });
        emailNotice = "Quotation saved and emailed to customer.";
      } catch {
        emailNotice =
          "Quotation saved & marked Sent, but email delivery failed (check RESEND_API_KEY).";
      }
    } else {
      emailNotice =
        "Quotation saved & marked Sent (configure RESEND_API_KEY to dispatch live emails).";
    }
  } else {
    emailNotice = "Quotation saved as Draft.";
  }

  revalidatePath("/admin");
  return { success: true, message: emailNotice, quotationId: quotation.id };
}

export async function updateQuotationStatusAction(
  quotationId: string,
  status: QuotationStatus
) {
  const { error: authErr, supabase } = await requireAdminSession();
  if (authErr || !supabase) {
    return { success: false, error: authErr ?? "Unauthorized" };
  }

  const { error } = await supabase
    .from("quotations")
    .update({ status })
    .eq("id", quotationId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/admin");
  return { success: true };
}
