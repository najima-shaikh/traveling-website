"use client";

import Link from "next/link";
import { useState } from "react";
import { Compass, Loader2 } from "lucide-react";
import { customerSignInAction } from "@/lib/actions/customer";

export default function CustomerLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    try {
      const result = await customerSignInAction(formData);
      if (!result.success) setError(result.error || "Unable to sign in.");
    } catch {
      // redirect() throws internally after a successful sign-in
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0F1D2C] px-6 py-28">
      <div className="w-full max-w-md rounded-3xl bg-[#F6F0E6] p-8 shadow-2xl sm:p-10">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1B3B2B] text-white">
            <Compass className="h-4 w-4" />
          </span>
          <span className="font-display text-2xl font-semibold text-[#0F1D2C]">Explore India</span>
        </Link>
        <h1 className="mt-7 font-display text-3xl font-semibold text-[#0F1D2C]">Customer Sign In</h1>
        <p className="mt-2 text-sm text-[#0F1D2C]/70">View inquiry updates and team acceptance.</p>
        <form action={handleSubmit} className="mt-7 space-y-5">
          <input name="email" type="email" required placeholder="Email address" className="w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-3 text-sm" />
          <input name="password" type="password" required placeholder="Password" className="w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-3 text-sm" />
          {error && <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-xs text-red-700">{error}</div>}
          <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white disabled:opacity-60">
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Signing in...</> : "Sign In"}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-[#0F1D2C]/70">
          New customer? <Link href="/customer/signup" className="font-semibold text-[#D96B27]">Create account</Link>
        </p>
      </div>
    </div>
  );
}
