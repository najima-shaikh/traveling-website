import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireAdminSession } from "@/lib/actions/admin";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import type { Inquiry, Quotation } from "@/types";
import { connection } from "next/server";

export const instant = false;

async function AdminDashboardContent() {
  const { error, supabase, user, profile } = await requireAdminSession();

  if (error || !supabase || !user) {
    redirect("/admin/login");
  }

  const [{ data: inquiries }, { data: quotations }] = await Promise.all([
    supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("quotations")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  return (
    <AdminDashboardClient
      adminEmail={profile?.email || user.email || "admin@exploreindia.in"}
      initialInquiries={(inquiries as Inquiry[]) ?? []}
      initialQuotations={(quotations as Quotation[]) ?? []}
    />
  );
}

export default async function AdminPage() {
  await connection();
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F6F0E6] text-sm text-[#0F1D2C]">
          Loading Explore India Concierge Dashboard...
        </div>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
