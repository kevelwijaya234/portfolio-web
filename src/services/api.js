import { supabase } from "../supabaseClient";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function getSafeExternalUrl(url) {
  if (!url || typeof url !== "string") return "";
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.href
      : "";
  } catch {
    return "";
  }
}

export async function getProjects() {
  if (!supabase) {
    console.warn("Supabase client is not configured.");
    return [];
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
  return data ?? [];
}

export async function getProjectBySlug(slug) {
  if (!supabase || !slug) {
    return null;
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) {
    console.error("Error fetching project detail:", error);
    return null;
  }
  return data;
}

export async function submitInquiry({ full_name, email, subject, message }) {
  if (!supabase) {
    throw new Error("Contact service is temporarily unavailable.");
  }

  const payload = {
    full_name: String(full_name ?? "").trim().slice(0, 100),
    email: String(email ?? "").trim().slice(0, 254),
    subject: String(subject ?? "").trim().slice(0, 120),
    message: String(message ?? "").trim().slice(0, 1000),
  };

  if (!payload.full_name || !payload.email || !payload.message) {
    throw new Error("Please complete all required fields.");
  }

  if (!EMAIL_PATTERN.test(payload.email)) {
    throw new Error("Please enter a valid email address.");
  }

  const { data, error } = await supabase.from("inquiries").insert([payload]);

  if (error) throw error;
  return data;
}

export function getDomainLabel(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  }
}

export function normalizeTechStack(techStack) {
  if (Array.isArray(techStack)) {
    return techStack.filter(Boolean).map((item) => String(item).trim());
  }
  if (typeof techStack === "string") {
    return techStack
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}
