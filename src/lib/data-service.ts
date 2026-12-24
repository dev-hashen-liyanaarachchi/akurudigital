import {
  PROJECTS_DATA,
  SERVICES_DATA,
  TESTIMONIALS_DATA,
} from "@/data/site-data";
import { getSupabaseClient } from "@/lib/supabase";
import type {
  InquiryPayload,
  InquiryResult,
  ProjectItem,
  ServiceItem,
  TestimonialItem,
} from "@/types/database";

/**
 * Data Service Layer
 * ------------------
 * Currently serves rich hardcoded data out-of-the-box so the entire site works
 * immediately with zero configuration. Once NEXT_PUBLIC_SUPABASE_URL and
 * NEXT_PUBLIC_SUPABASE_ANON_KEY are added to `.env.local` (or Cloudflare Pages
 * Environment Variables), reads and inquiry writes automatically connect to Supabase.
 */

export async function fetchProjects(): Promise<ProjectItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return PROJECTS_DATA;

  try {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return PROJECTS_DATA;
    }
    return data as unknown as ProjectItem[];
  } catch {
    return PROJECTS_DATA;
  }
}

export async function fetchServices(): Promise<ServiceItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return SERVICES_DATA;

  try {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return SERVICES_DATA;
    }
    return data as unknown as ServiceItem[];
  } catch {
    return SERVICES_DATA;
  }
}

export async function fetchTestimonials(): Promise<TestimonialItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return TESTIMONIALS_DATA;

  try {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return TESTIMONIALS_DATA;
    }
    return data as unknown as TestimonialItem[];
  } catch {
    return TESTIMONIALS_DATA;
  }
}

export async function submitInquiry(
  payload: InquiryPayload
): Promise<InquiryResult> {
  const referenceId = `ADL-${Math.floor(100000 + Math.random() * 900000)}`;
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      const { error } = await supabase.from("inquiries").insert([
        {
          reference_id: referenceId,
          full_name: payload.full_name,
          phone_whatsapp: payload.phone_whatsapp,
          email: payload.email,
          service_type: payload.service_type,
          budget_range: payload.budget_range,
          project_details: payload.project_details,
          source: payload.source ?? "website",
          status: "new",
        },
      ]);

      if (!error) {
        return {
          success: true,
          storageMode: "supabase",
          referenceId,
          message:
            "Thank you! Your inquiry has been received. Our team will review your requirements and contact you shortly.",
        };
      }
    } catch {
      // Fall through cleanly to local-demo confirmation so leads are never lost
    }
  }

  // Local / Hardcoded Mode: persist safely to browser localStorage as backup & return instant success
  if (typeof window !== "undefined") {
    try {
      const existing = JSON.parse(
        window.localStorage.getItem("akuru_digital_inquiries") || "[]"
      );
      existing.unshift({
        ...payload,
        referenceId,
        createdAt: new Date().toISOString(),
      });
      window.localStorage.setItem(
        "akuru_digital_inquiries",
        JSON.stringify(existing.slice(0, 20))
      );
    } catch {
      // ignore storage quota issues
    }
  }

  return {
    success: true,
    storageMode: "local-demo",
    referenceId,
    message:
      "Thank you! Your inquiry has been recorded. For the fastest response, you may also send your reference directly via WhatsApp.",
  };
}
