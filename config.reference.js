/* =====================================================================
   IVC WEBSITE — CONTENT CONFIG
   -----------------------------------------------------------------
   Edit ONLY this file to change any text, dates, or links on the site.
   Everything here gets injected into the page by script.js.
   Do not edit index.html or styles.css unless you want to change
   layout/design — all copy lives here.
   ===================================================================== */

window.IVC_CONFIG = {

  // ---- Brand ----
  competitionName: "International Volunteering Competition",
  shortName: "IVC",
  tagline: "Local action. Global recognition.",

  // ---- Key dates ----
  registrationDeadlineISO: "2026-08-10T23:59:59", // used by the countdown timer

  // ---- Calls to action ----
  // Paste your real Google Form / Tally / Typeform link below when ready.
  registrationUrl: "PASTE_REGISTRATION_LINK_HERE",

  // ---- Challenge Focus ----
  // Placeholder theme — swap this out any time for your real challenge copy.
  challengeTitle: "This Year's Challenge: Community Impact Sprint",
  challengeParagraphs: [
    "Every participant identifies one real, unmet need in their own community — something small enough to act on alone or in a small team, but meaningful enough to leave a lasting mark.",
    "Over the Execution phase, you design and carry out a short volunteering project that addresses that need: a clean-up, a donation drive, a tutoring initiative, an awareness campaign, a digital project for an underserved group — the format is yours to choose.",
    "What matters is the outcome. Judges are looking for real people helped, honest documentation of what you did, and evidence that you made the most of the time and resources you had."
  ],

  // ---- Eligibility ----
  eligibility: [
    { label: "Age", detail: "16–21 years old by August 2026" },
    { label: "Nationality", detail: "Open to all nationalities — anywhere in the world" }
  ],

  // ---- Timeline ----
  timeline: [
    {
      phase: "Registration",
      dates: "15 Jul – 10 Aug 2026",
      detail: "Apply through the registration form."
    },
    {
      phase: "Execution",
      dates: "11 Aug – 15 Aug 2026",
      detail: "Do your volunteer work, log your results, and capture evidence."
    },
    {
      phase: "Submission",
      dates: "16 Aug – 18 Aug 2026",
      detail: "Submit your results, stats, and photo/video evidence."
    },
    {
      phase: "Results",
      dates: "Early – late September 2026",
      detail: "Winners are announced."
    }
  ],

  // ---- Judging criteria (weights must total 100) ----
  judging: [
    { label: "Impact & Scale", weight: 50, detail: "People helped, tangible outcomes." },
    { label: "Quality of Evidence", weight: 25, detail: "Before/after media, verification letters." },
    { label: "Effort & Resourcefulness", weight: 15, detail: "Logistics, overcoming obstacles, execution quality (incl. digital projects)." },
    { label: "Creativity", weight: 10, detail: "Innovative approaches to community impact." }
  ],
  judgingWarning: "Cheating or rule violations result in automatic disqualification.",

  // ---- Recognition (no cash prizes) ----
  recognition: [
    {
      title: "Certificate of Achievement",
      detail: "Awarded to every participant who completes and submits a qualifying entry."
    },
    {
      title: "Gold, Silver & Bronze Medals",
      detail: "Awarded to the top-performing participants, based on the judging criteria."
    },
    {
      title: "Top Performer Certificates",
      detail: "Special recognition certificates for the highest-scoring entries."
    }
  ],

  // ---- FAQ ----
  faq: [
    {
      q: "Who can join?",
      a: "Anyone aged 16–21 by August 2026, from any nationality, can take part."
    },
    {
      q: "Is there a fee?",
      a: "[NEEDS INFO — confirm fee/no-fee status here; check the registration form for the latest details.]"
    },
    {
      q: "What counts as valid evidence?",
      a: "Clear before/after photos or videos of your project, plus any verification letters (e.g. from an organization, school, or community leader) that confirm the work took place."
    },
    {
      q: "Can I work in a team or only solo?",
      a: "[NEEDS INFO — confirm whether solo only, team only, or both are allowed.]"
    },
    {
      q: "What happens if I miss a deadline?",
      a: "The competition runs on the fixed timeline above. Entries submitted after 18 August 2026 cannot be considered, so plan your evidence collection early."
    }
  ],

  // ---- Organizer / Contact ----
  organizerName: "Obour Athar Club",
  contactEmail: "obour.athar.club@atherinitiative.org",
  socialLinks: {
    instagram: "PASTE_INSTAGRAM_LINK_HERE",
    whatsapp: "PASTE_WHATSAPP_CHANNEL_LINK_HERE",
    telegram: "PASTE_TELEGRAM_LINK_HERE"
  },

  // ---- Footer ----
  footerNote: "A competition by " // + organizerName is appended automatically
};
