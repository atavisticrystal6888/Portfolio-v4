import { CONTACT_EMAIL, EMPLOYER, JOB_SUMMARY, JOB_TITLE } from "@/lib/site";

export interface FAQItem {
  question: string;
  answer: string;
}

/**
 * Single source for the visible FAQ (FAQAccordion) and the FAQPage JSON-LD
 * (src/app/contact/page.tsx), so the schema can never drift from the page.
 * A plain module, not the "use client" accordion file: a server component
 * importing a value from a client module gets a client reference, not data.
 */
export const FAQ_ITEMS: FAQItem[] = [
  { question: "What do you work on now?", answer: `I am an ${JOB_TITLE} at ${EMPLOYER}. The role ${JOB_SUMMARY}. The internal detail stays internal.` },
  { question: "Can I ask about one of your case studies?", answer: "Yes. Questions about how a build was scoped, tested or measured are welcome, and so are corrections to anything on this site." },
  { question: "What's the best way to reach you?", answer: `Email at ${CONTACT_EMAIL} or connect on LinkedIn. I usually reply within a day or two.` },
  { question: "Where are you based?", answer: "In India. Email and LinkedIn are the fastest ways to reach me from anywhere." },
];
