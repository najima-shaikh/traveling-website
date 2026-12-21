import { cacheLife, cacheTag } from "next/cache";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { DESTINATIONS_DATA, getStaticDestinationBySlug } from "@/data/destinations";
import { PACKAGES_DATA, getStaticPackageBySlug } from "@/data/packages";
import type { Destination, TourPackage } from "@/types";

function getPublicAnonClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey || url.includes("your-project-id")) {
    return null;
  }
  return createSupabaseClient(url, anonKey);
}

export async function getDestinations(): Promise<Destination[]> {
  "use cache";
  cacheTag("destinations");
  cacheLife("hours");

  const supabase = getPublicAnonClient();
  if (!supabase) {
    return DESTINATIONS_DATA;
  }

  try {
    const { data, error } = await supabase
      .from("destinations")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return DESTINATIONS_DATA;
    }

    return data as unknown as Destination[];
  } catch {
    return DESTINATIONS_DATA;
  }
}

export async function getDestinationBySlug(slug: string): Promise<Destination | null> {
  "use cache";
  cacheTag("destinations", `destination-${slug}`);
  cacheLife("hours");

  const supabase = getPublicAnonClient();
  if (!supabase) {
    return getStaticDestinationBySlug(slug) ?? null;
  }

  try {
    const { data, error } = await supabase
      .from("destinations")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error || !data) {
      return getStaticDestinationBySlug(slug) ?? null;
    }

    return data as unknown as Destination;
  } catch {
    return getStaticDestinationBySlug(slug) ?? null;
  }
}

export async function getTourPackages(): Promise<TourPackage[]> {
  "use cache";
  cacheTag("packages");
  cacheLife("hours");

  const supabase = getPublicAnonClient();
  if (!supabase) {
    return PACKAGES_DATA;
  }

  try {
    const { data, error } = await supabase
      .from("tour_packages")
      .select("*")
      .eq("is_active", true)
      .order("featured", { ascending: false });

    if (error || !data || data.length === 0) {
      return PACKAGES_DATA;
    }

    return data as unknown as TourPackage[];
  } catch {
    return PACKAGES_DATA;
  }
}

export async function getTourPackageBySlug(slug: string): Promise<TourPackage | null> {
  "use cache";
  cacheTag("packages", `package-${slug}`);
  cacheLife("hours");

  const supabase = getPublicAnonClient();
  if (!supabase) {
    return getStaticPackageBySlug(slug) ?? null;
  }

  try {
    const { data, error } = await supabase
      .from("tour_packages")
      .select("*")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (error || !data) {
      return getStaticPackageBySlug(slug) ?? null;
    }

    return data as unknown as TourPackage;
  } catch {
    return getStaticPackageBySlug(slug) ?? null;
  }
}
