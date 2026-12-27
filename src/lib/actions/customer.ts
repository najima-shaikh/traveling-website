"use server";

import { redirect } from "next/navigation";
import { isSupabaseConfigured, createServerSupabaseClient } from "@/lib/supabase/server";

export async function customerSignUpAction(formData: FormData) {
  const fullName = String(formData.get("full_name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!fullName || !email || password.length < 8) {
    return { success: false, error: "Enter your name and use a password with at least 8 characters." };
  }
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Supabase is not configured." };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { success: false, error: "Unable to initialize Supabase." };

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
  if (error) return { success: false, error: error.message };

  if (!data.session) {
    return {
      success: true,
      message: "Account created. Please verify your email, then sign in.",
    };
  }

  redirect("/customer");
}

export async function customerSignInAction(formData: FormData) {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  if (!email || !password) return { success: false, error: "Email and password are required." };
  if (!isSupabaseConfigured()) return { success: false, error: "Supabase is not configured." };

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { success: false, error: "Unable to initialize Supabase." };

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { success: false, error: error?.message || "Invalid login credentials." };

  redirect("/customer");
}

export async function customerSignOutAction() {
  const supabase = await createServerSupabaseClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/customer/login");
}
