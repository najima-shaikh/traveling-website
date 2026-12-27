"use server";

import { z } from "zod";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";

const inquirySchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  preferred_destination: z.string().trim().min(2, "Please select a destination"),
  travellers_count: z.coerce
    .number()
    .int()
    .min(1, "At least 1 traveller is required")
    .max(50, "For groups over 50, please note in requirements"),
  travel_start_date: z.string().min(4, "Please choose a preferred start date"),
  travel_duration: z.string().trim().min(2, "Please select a travel duration"),
  budget: z.string().trim().min(2, "Please select an estimated budget"),
  additional_requirements: z.string().trim().max(2000).optional().default(""),
});

export type InquiryFormState = {
  success: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitInquiryAction(
  _prevState: InquiryFormState,
  formData: FormData
): Promise<InquiryFormState> {
  const raw = {
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    preferred_destination: formData.get("preferred_destination"),
    travellers_count: formData.get("travellers_count"),
    travel_start_date: formData.get("travel_start_date"),
    travel_duration: formData.get("travel_duration"),
    budget: formData.get("budget"),
    additional_requirements: formData.get("additional_requirements") ?? "",
  };

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      error: "Please review the highlighted fields below.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error:
        "Supabase is not configured yet. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.",
    };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return {
      success: false,
      error: "Unable to initialize database client.",
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase.from("inquiries").insert({
    user_id: user?.id ?? null,
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    preferred_destination: parsed.data.preferred_destination,
    travellers_count: parsed.data.travellers_count,
    travel_start_date: parsed.data.travel_start_date,
    travel_duration: parsed.data.travel_duration,
    budget: parsed.data.budget,
    additional_requirements: parsed.data.additional_requirements || null,
    status: "Pending",
  });

  if (error) {
    return {
      success: false,
      error: "We could not save your inquiry right now. Please try again shortly.",
    };
  }

  return {
    success: true,
    message:
      "Thank you! Your bespoke journey inquiry has been received with status Pending. Our travel curators will reach out within 24 hours.",
  };
}
