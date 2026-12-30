import { useState } from "react";
import { AlertCircle, ArrowRight, Check, CheckCircle2, Copy, Loader2, MapPin } from "lucide-react";
import { submitInquiry } from "../services/api";
import { isSupabaseConfigured } from "../supabaseClient";

const EMAIL_ADDRESS = "kevelwijaya234@gmail.com";

const INQUIRY_TYPES = ["Full-Stack Web Development", "Information Systems Consulting", "Internship / Collaboration", "UI/UX Design & Prototyping", "General Inquiry"];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 1000;

const INITIAL_FORM = {
  full_name: "",
  email: "",
  subject: INQUIRY_TYPES[0],
  message: "",
  website: "", // Honeypot field — must remain empty for legitimate users
};

function validateForm(values) {
  const errors = {};
  const trimmedName = values.full_name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.full_name = "Please enter your full name.";
  } else if (trimmedName.length > MAX_NAME_LENGTH) {
    errors.full_name = `Full name must be ${MAX_NAME_LENGTH} characters or fewer.`;
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (trimmedEmail.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!INQUIRY_TYPES.includes(values.subject)) {
    errors.subject = "Please select a valid inquiry type.";
  }

  if (!trimmedMessage) {
    errors.message = "Please enter a brief message.";
  } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    // Silent honeypot check: drop automated bot submissions without hitting Supabase
    if (form.website.trim() !== "") {
      setStatus({
        type: "success",
        message: "Thank you! Your inquiry has been received. I will reply within 1–2 business days.",
      });
      setForm(INITIAL_FORM);
      setFieldErrors({});
      return;
    }

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setStatus({
        type: "error",
        message: "Please review the highlighted fields before sending.",
      });
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});
    setStatus({ type: "idle", message: "" });

    try {
      await submitInquiry({
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        subject: form.subject,
        message: form.message.trim(),
      });
      setStatus({
        type: "success",
        message: "Thank you! Your inquiry has been received and saved to Supabase. I will reply within 1–2 business days.",
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus({
        type: "error",
        message: err.message || "Could not send your message. Please try again shortly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5">
          <p className="editorial-enter text-[11px] font-semibold uppercase tracking-[0.16em] text-maroon/85">Contact &amp; Collaboration</p>

          <h1 className="editorial-enter mt-4 font-serif text-4xl sm:text-5xl font-bold leading-[1.06] tracking-tight text-burgundy" style={{ animationDelay: "100ms" }}>
            Let&apos;s Build Something Meaningful
          </h1>

          <p className="editorial-enter mt-5 text-sm sm:text-base leading-relaxed text-burgundy/75" style={{ animationDelay: "200ms" }}>
            Open to full-stack web development internships, Information Systems architecture consulting, and collaborative product builds.
          </p>

          <div className="editorial-enter mt-8 pt-8 border-t border-taupe/70 space-y-6" style={{ animationDelay: "300ms" }}>
            {/* Direct Email */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-burgundy/60">Direct Email</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a href={`mailto:${EMAIL_ADDRESS}`} className="text-base font-semibold text-burgundy hover:text-maroon transition-colors">
                  {EMAIL_ADDRESS}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-taupe bg-champagne/60 px-3 py-1 text-xs font-semibold text-burgundy hover:bg-champagne transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Location */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-burgundy/60">Location</p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-burgundy/85">
                <MapPin className="w-4 h-4 text-maroon shrink-0" />
                Jakarta, Indonesia · Available for Remote
              </p>
            </div>

            {/* Social Profiles */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-burgundy/60">Social Profiles</p>
              <div className="mt-2 flex items-center gap-5 text-sm font-semibold">
                <a href="https://github.com/kevelwijaya234" target="_blank" rel="noopener noreferrer" className="text-burgundy underline underline-offset-4 decoration-taupe hover:decoration-maroon hover:text-maroon transition-colors">
                  GitHub
                </a>
                <a href="https://linkedin.com/in/kevelwijaya" target="_blank" rel="noopener noreferrer" className="text-burgundy underline underline-offset-4 decoration-taupe hover:decoration-maroon hover:text-maroon transition-colors">
                  LinkedIn
                </a>
                <a href="https://email.com/kevelwijaya234" target="_blank" rel="noopener noreferrer" className="text-burgundy underline underline-offset-4 decoration-taupe hover:decoration-maroon hover:text-maroon transition-colors">
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            style={{ animationDelay: "200ms" }}
            className="editorial-enter relative rounded-2xl bg-champagne/75 border border-[#C6B7A2] p-6 sm:p-8 lg:p-10 space-y-6 transition-all duration-300 ease-out hover:border-[#6A2931]/65 hover:shadow-[0_14px_30px_-14px_rgba(83,27,36,0.16)]"
          >
            {/* Hidden honeypot field to silently catch automated spam bots */}
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="full_name" className="block text-xs font-semibold text-burgundy mb-2">
                  Full Name
                </label>
                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  required
                  maxLength={MAX_NAME_LENGTH}
                  disabled={isSubmitting}
                  autoComplete="name"
                  value={form.full_name}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.full_name)}
                  aria-describedby={fieldErrors.full_name ? "full_name-error" : undefined}
                  placeholder="Nadia Kusuma"
                  className={[
                    "w-full rounded-lg border bg-cream px-4 py-3 text-sm text-burgundy placeholder:text-burgundy/40 focus:outline-none focus:ring-2 focus:ring-maroon/25 focus:border-maroon disabled:opacity-65",
                    fieldErrors.full_name ? "border-maroon" : "border-taupe",
                  ].join(" ")}
                />
                {fieldErrors.full_name && (
                  <p id="full_name-error" className="mt-1.5 text-xs font-medium text-maroon">
                    {fieldErrors.full_name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-burgundy mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={MAX_EMAIL_LENGTH}
                  disabled={isSubmitting}
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  placeholder="nadia@company.id"
                  className={[
                    "w-full rounded-lg border bg-cream px-4 py-3 text-sm text-burgundy placeholder:text-burgundy/40 focus:outline-none focus:ring-2 focus:ring-maroon/25 focus:border-maroon disabled:opacity-65",
                    fieldErrors.email ? "border-maroon" : "border-taupe",
                  ].join(" ")}
                />
                {fieldErrors.email && (
                  <p id="email-error" className="mt-1.5 text-xs font-medium text-maroon">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-semibold text-burgundy mb-2">
                Subject / Inquiry Type
              </label>
              <select
                id="subject"
                name="subject"
                disabled={isSubmitting}
                value={form.subject}
                onChange={handleChange}
                className="w-full rounded-lg border border-taupe bg-cream px-4 py-3 text-sm text-burgundy focus:outline-none focus:ring-2 focus:ring-maroon/25 focus:border-maroon disabled:opacity-65"
              >
                {INQUIRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="message" className="block text-xs font-semibold text-burgundy">
                  Message
                </label>
                <span className="text-[11px] text-burgundy/55 tabular-nums">
                  {form.message.length} / {MAX_MESSAGE_LENGTH}
                </span>
              </div>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                maxLength={MAX_MESSAGE_LENGTH}
                disabled={isSubmitting}
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.message)}
                aria-describedby={fieldErrors.message ? "message-error" : undefined}
                placeholder="Tell me about your project scope, timeline, or team..."
                className={[
                  "w-full rounded-lg border bg-cream px-4 py-3 text-sm text-burgundy placeholder:text-burgundy/40 focus:outline-none focus:ring-2 focus:ring-maroon/25 focus:border-maroon resize-y disabled:opacity-65",
                  fieldErrors.message ? "border-maroon" : "border-taupe",
                ].join(" ")}
              />
              {fieldErrors.message && (
                <p id="message-error" className="mt-1.5 text-xs font-medium text-maroon">
                  {fieldErrors.message}
                </p>
              )}
            </div>

            {/* Supabase Connection / Submission Feedback Banner */}
            <div
              role="status"
              aria-live="polite"
              className={[
                "rounded-lg border px-4 py-3 flex items-start gap-2.5 text-xs leading-relaxed",
                status.type === "success" ? "border-emerald-700/35 bg-emerald-50/80 text-emerald-900" : status.type === "error" ? "border-maroon/40 bg-cream text-maroon" : "border-taupe/70 bg-cream/65 text-burgundy/75",
              ].join(" ")}
            >
              {status.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" />
              ) : status.type === "error" ? (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-maroon" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-burgundy/65" />
              )}
              <span>
                {status.message ||
                  (isSupabaseConfigured
                    ? "Connected to Supabase inquiries table — confirmation will appear here upon submission."
                    : import.meta.env.DEV
                      ? "Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local to activate submissions to the Supabase inquiries table."
                      : "Contact form is temporarily unavailable. Please reach out via direct email above.")}
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-maroon px-6 py-3.5 text-sm font-semibold text-cream hover:bg-burgundy transition-colors disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  Send Message
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
