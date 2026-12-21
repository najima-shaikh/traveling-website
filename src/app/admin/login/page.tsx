"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, Lock, Loader2 } from "lucide-react";
import { adminSignInAction } from "@/lib/actions/admin";

export default function AdminLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setLoading(true);
    try {
      const res = await adminSignInAction(formData);
      if (res?.error) {
        setError(res.error);
      }
    } catch {
      // Next.js redirect() throws internally on success
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0F1D2C] px-6 py-12">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#F6F0E6] p-8 shadow-2xl sm:p-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1B3B2B] text-white">
              <Compass className="h-4.5 w-4.5" />
            </span>
            <span className="font-display text-2xl font-semibold text-[#0F1D2C]">
              Explore India
            </span>
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1B3B2B]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1B3B2B]">
            <Lock className="h-3 w-3" />
            Admin
          </span>
        </div>

        <h1 className="mt-7 font-display text-3xl font-semibold text-[#0F1D2C]">
          Concierge Dashboard Sign In
        </h1>
        <p className="mt-2 text-sm text-[#0F1D2C]/70">
          Authorized Explore India administrators only. Protected by Supabase
          Row Level Security.
        </p>

        <form action={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
            >
              Admin Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="admin@exploreindia.in"
              className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-3 text-sm text-[#0F1D2C] outline-none focus:border-[#D96B27]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold uppercase tracking-wider text-[#0F1D2C]/75"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="mt-2 w-full rounded-xl border border-[#0F1D2C]/15 bg-white px-4 py-3 text-sm text-[#0F1D2C] outline-none focus:border-[#D96B27]"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1B3B2B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#D96B27] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <span>Sign In to Dashboard</span>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-[#0F1D2C]/65 hover:text-[#D96B27]"
          >
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
