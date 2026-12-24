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

async function triggerResendEmails(
  payload: InquiryPayload,
  referenceId: string
): Promise<boolean> {
  if (!payload.email) return false;
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        reference_id: referenceId,
      }),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { emailSent?: boolean };
    return Boolean(data.emailSent);
  } catch {
    return false;
  }
}

export async function submitInquiry(
  payload: InquiryPayload
): Promise<InquiryResult> {
  const referenceId = `ADL-${Math.floor(100000 + Math.random() * 900000)}`;
  const supabase = getSupabaseClient();

  let savedToSupabase = false;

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
        savedToSupabase = true;
      }
    } catch {
      // Fall through cleanly so email & user confirmation still succeed
    }
  }

  // Trigger automated Thank You email (noreply@akurudigital.com) + support@akurudigital.com alert via Cloudflare Worker + Resend
  const emailSent = await triggerResendEmails(payload, referenceId);

  // Local backup if Supabase table hasn't been created yet
  if (!savedToSupabase && typeof window !== "undefined") {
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
      // ignore storage quota errors
    }
  }

  return {
    success: true,
    storageMode: savedToSupabase ? "supabase" : "local-demo",
    referenceId,
    emailSent,
    message: emailSent
      ? `Thank you! A confirmation email has been sent to ${payload.email}. Our team will review your requirements and contact you shortly.`
      : "Thank you! Your inquiry has been received. Our engineering team will review your requirements and contact you shortly.",
  };
}
