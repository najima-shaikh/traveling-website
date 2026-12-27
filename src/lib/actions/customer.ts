"use server";

import { redirect } from "next/navigation";
import {
  isSupabaseConfigured,
  createAdminSupabaseClient,
  createServerSupabaseClient,
} from "@/lib/supabase/server";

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
  const adminSupabase = createAdminSupabaseClient();
  if (!supabase || !adminSupabase) {
    return { success: false, error: "Unable to initialize Supabase." };
  }

  const { data: usersPage, error: listError } =
    await adminSupabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (listError) return { success: false, error: listError.message };

  const existing = usersPage.users.find(
    (user) => user.email?.toLowerCase() === email.toLowerCase()
  );

  if (existing) {
    const { error: updateError } = await adminSupabase.auth.admin.updateUserById(
      existing.id,
      {
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name: fullName },
      }
    );
    if (updateError) return { success: false, error: updateError.message };
  } else {
    const { error: createError } = await adminSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName },
    });
    if (createError) return { success: false, error: createError.message };
  }

  const { data: signInData, error: signInError } =
    await supabase.auth.signInWithPassword({ email, password });
  if (signInError || !signInData.user) {
    return {
      success: true,
      message: "Account is ready. Please sign in.",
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
  if (error || !data.user) {
    const message =
      error?.message?.toLowerCase().includes("email not confirmed")
        ? "Please create or reset this account on the Sign Up page first."
        : error?.message || "Invalid login credentials.";
    return { success: false, error: message };
  }

  redirect("/customer");
}

export async function customerSignOutAction() {
  const supabase = await createServerSupabaseClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/customer/login");
}
