"use client";

import Link from "next/link";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { customerSignUpAction } from "@/lib/actions/customer";

export default function CustomerSignupPage() {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    setMessage(null);
    const result = await customerSignUpAction(formData);
    setLoading(false);
    if (result.success) setMessage(result.message || "Account created.");
    else setError(result.error || "Unable to create account.");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0F1D2C] px-6 py-28">
      <div className="w-full max-w-md rounded-3xl bg-[#F6F0E6] p-8 shadow-2xl sm:p-10">
        <h1 className="font-display text-3xl font-semibold text-[#0F1D2C]">Create Customer Account</h1>
        <p className="mt-2 text-sm text-[#0F1D2C]/70">Use the same email you entered in your travel inquiry. No email verification step is required.</p>
        <form action={handleSubmit} className="mt-7 space-y-5">
          <input name="full_name" required placeholder="Full name" className="w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-3 text-sm" />
          <input name="email" type="email" required placeholder="Email address" className="w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-3 text-sm" />
          <input name="password" type="password" required minLength={8} placeholder="Password (minimum 8 characters)" className="w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-3 text-sm" />
          {error && <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700">{error}</div>}
          {message && <div role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-xs text-emerald-800">{message}</div>}
          <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white disabled:opacity-60">
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Creating account...</> : "Create Account"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-[#0F1D2C]/70">
          Already have an account? <Link href="/customer/login" className="font-semibold text-[#D96B27]">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
