export interface SponsorshipEnquiryPayload {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  sponsorshipInterest: string;
  message: string;
  submittedAt: string;
}

export interface SubmissionResult {
  ok: boolean;
  referenceId: string;
  mode: "local-preview" | "supabase";
  message: string;
}

/**
 * Modular submission adapter for the Sponsorship Enquiry Form.
 *
 * TO CONNECT SUPABASE LATER:
 * 1. Install `@supabase/supabase-js`.
 * 2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`.
 * 3. Create table `sponsorship_enquiries` with columns matching `SponsorshipEnquiryPayload`.
 * 4. Uncomment the Supabase block below and remove the local-preview fallback.
 */
export async function submitSponsorshipEnquiry(
  payload: SponsorshipEnquiryPayload
): Promise<SubmissionResult> {
  // Simulate realistic brief dispatch delay in preview mode
  await new Promise((resolve) => setTimeout(resolve, 650));

  /*
  // --- SUPABASE INTEGRATION TEMPLATE ---
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (supabaseUrl && supabaseKey) {
    const { createClient } = await import("@supabase/supabase-js");
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { error } = await supabase.from("sponsorship_enquiries").insert({
      company_name: payload.companyName,
      contact_person: payload.contactPerson,
      email: payload.email,
      phone: payload.phone,
      sponsorship_interest: payload.sponsorshipInterest,
      message: payload.message,
      submitted_at: payload.submittedAt,
    });
    if (error) {
      throw new Error(error.message);
    }
    return {
      ok: true,
      referenceId: `TK27-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      mode: "supabase",
      message: "Your enquiry has been recorded by the Tentkotta '27 team.",
    };
  }
  */

  const referenceId = `TK27-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  return {
    ok: true,
    referenceId,
    mode: "local-preview",
    message:
      "Enquiry captured in preview mode. Connect Supabase in src/lib/submitEnquiry.ts for live database storage.",
  };
}
