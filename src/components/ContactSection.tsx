"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import { SITE } from "@/data/site";
import { SPONSORSHIP_TIERS } from "@/data/sponsorship";
import {
  submitSponsorshipEnquiry,
  type SubmissionResult,
} from "@/lib/submitEnquiry";
import { SectionEyebrow, TicketButton } from "./CinemaElements";

interface FormState {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  sponsorshipInterest: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  companyName: "",
  contactPerson: "",
  email: "",
  phone: "",
  sponsorshipInterest: "Title Partner",
  message: "",
};

export function ContactSection({
  preselectedTier,
}: {
  preselectedTier: string | null;
}) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    if (preselectedTier) {
      setForm((prev) => ({ ...prev, sponsorshipInterest: preselectedTier }));
      setResult(null);
    }
  }, [preselectedTier]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.companyName.trim()) {
      next.companyName = "Please enter your company or brand name.";
    }
    if (!form.contactPerson.trim()) {
      next.contactPerson = "Please enter a contact person's name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please provide a valid email address.";
    }
    if (form.phone.trim().replace(/\D/g, "").length < 7) {
      next.phone = "Please provide a reachable phone number.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Share a short note (at least 10 characters) about your goals.";
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    try {
      setSubmitting(true);
      const res = await submitSponsorshipEnquiry({
        companyName: form.companyName.trim(),
        contactPerson: form.contactPerson.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        sponsorshipInterest: form.sponsorshipInterest,
        message: form.message.trim(),
        submittedAt: new Date().toISOString(),
      });
      setResult(res);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong while submitting your enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setResult(null);
    setSubmitError(null);
  };

  const inputBase =
    "w-full border border-charcoal/35 bg-cream-light px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 transition focus:border-burgundy focus:bg-cream focus:outline-none focus:ring-1 focus:ring-burgundy";

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-burgundy py-20 text-cream sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-burgundy via-burgundy-deep to-charcoal-deep opacity-90"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Contact Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <SectionEyebrow number="10" label="Sponsorship Enquiry" tone="light" />
            <h2 className="mt-5 font-poster text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] text-cream">
              Let&apos;s Make Cinematic History Together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-cream/85 sm:text-lg">
              Partner with Tentkotta 2027 and become part of an unforgettable
              celebration of Indian cinema.
            </p>

            {/* Box-Office Desk Details */}
            <div className="mt-10 space-y-5 border-t border-cream/20 pt-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-mustard/50 bg-charcoal-deep/60 text-mustard">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-mustard uppercase">
                    Email Desk
                  </p>
                  <p className="mt-0.5 text-sm text-cream">{SITE.contactEmail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-mustard/50 bg-charcoal-deep/60 text-mustard">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-mustard uppercase">
                    Phone / WhatsApp
                  </p>
                  <p className="mt-0.5 text-sm text-cream">{SITE.contactPhone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-mustard/50 bg-charcoal-deep/60 text-mustard">
                  <Instagram className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-mustard uppercase">
                    Social Channel
                  </p>
                  <p className="mt-0.5 text-sm text-cream">
                    {SITE.instagramHandle}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-mustard/50 bg-charcoal-deep/60 text-mustard">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-mustard uppercase">
                    Venue
                  </p>
                  <p className="mt-0.5 text-sm text-cream/90">{SITE.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Vintage Cinema Booking Slip Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="border-2 border-mustard bg-cream p-6 text-charcoal shadow-poster sm:p-9">
              {/* Form Header Strip */}
              <div className="mb-7 flex flex-wrap items-center justify-between gap-2 border-b-2 border-charcoal pb-3">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.24em] text-burgundy uppercase">
                    OFFICIAL BOOKING SLIP
                  </span>
                  <h3 className="font-display text-2xl font-bold text-charcoal">
                    Partnership Enquiry Form
                  </h3>
                </div>
                <span className="border border-burgundy/40 bg-burgundy/10 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-burgundy uppercase">
                  VIBRANCE &apos;27
                </span>
              </div>

              {result ? (
                /* Stamped Cinema Ticket Confirmation Receipt */
                <div className="ticket-notches border-2 border-dashed border-burgundy bg-cream-light p-6 text-center sm:p-10">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-forest bg-forest/10 text-forest">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-mono text-[11px] font-semibold tracking-[0.26em] text-forest uppercase">
                    ENQUIRY STAMPED · {result.referenceId}
                  </p>
                  <h4 className="mt-2 font-poster text-3xl text-burgundy">
                    Thank You, {form.contactPerson}.
                  </h4>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/85">
                    Your partnership request for{" "}
                    <strong className="font-semibold text-charcoal">
                      {form.companyName}
                    </strong>{" "}
                    ({form.sponsorshipInterest}) has been recorded.
                  </p>
                  <p className="mx-auto mt-4 max-w-md border border-charcoal/20 bg-cream px-3 py-2 font-mono text-[10px] text-charcoal/70">
                    {result.message}
                  </p>
                  <div className="mt-7">
                    <TicketButton variant="charcoal" onClick={handleReset}>
                      <RotateCcw className="h-3.5 w-3.5" />
                      Submit Another Enquiry
                    </TicketButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="companyName"
                        className="mb-1.5 block font-condensed text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                      >
                        Company / Brand Name *
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="e.g. Acme Consumer Brands"
                        className={inputBase}
                        aria-invalid={Boolean(errors.companyName)}
                      />
                      {errors.companyName && (
                        <p className="mt-1 font-mono text-[11px] text-burgundy">
                          {errors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contactPerson"
                        className="mb-1.5 block font-condensed text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                      >
                        Contact Person *
                      </label>
                      <input
                        id="contactPerson"
                        name="contactPerson"
                        type="text"
                        value={form.contactPerson}
                        onChange={handleChange}
                        placeholder="Full name"
                        className={inputBase}
                        aria-invalid={Boolean(errors.contactPerson)}
                      />
                      {errors.contactPerson && (
                        <p className="mt-1 font-mono text-[11px] text-burgundy">
                          {errors.contactPerson}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block font-condensed text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className={inputBase}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1 font-mono text-[11px] text-burgundy">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block font-condensed text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className={inputBase}
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && (
                        <p className="mt-1 font-mono text-[11px] text-burgundy">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="sponsorshipInterest"
                      className="mb-1.5 block font-condensed text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                    >
                      Sponsorship Interest
                    </label>
                    <select
                      id="sponsorshipInterest"
                      name="sponsorshipInterest"
                      value={form.sponsorshipInterest}
                      onChange={handleChange}
                      className={inputBase}
                    >
                      {SPONSORSHIP_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.category}>
                          {tier.category}
                        </option>
                      ))}
                      <option value="Custom Partnership / Multiple Tiers">
                        Custom Partnership / Multiple Tiers
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block font-condensed text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your brand objectives, preferred activation ideas, or questions..."
                      className={inputBase}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && (
                      <p className="mt-1 font-mono text-[11px] text-burgundy">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <p className="border border-burgundy bg-burgundy/10 px-3 py-2 font-mono text-xs text-burgundy">
                      {submitError}
                    </p>
                  )}

                  <div className="flex flex-col justify-between gap-4 border-t border-dashed border-charcoal/30 pt-5 sm:flex-row sm:items-center">
                    <span className="font-mono text-[10px] text-charcoal/65 uppercase">
                      No confirmed sponsors yet · Open for enquiry.
                    </span>
                    <TicketButton
                      type="submit"
                      variant="burgundy"
                      disabled={submitting}
                    >
                      {submitting ? "Dispatching..." : "Submit Enquiry"}
                      <Send className="h-3.5 w-3.5" />
                    </TicketButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
