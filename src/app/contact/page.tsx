import { generatePageMetadata } from "@/lib/metadata";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { FAQAccordion } from "@/components/contact/FAQAccordion";
import { FAQ_ITEMS } from "@/components/contact/faq";
import { DirectLinks } from "@/components/contact/DirectLinks";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  absoluteUrl,
  AVAILABILITY,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";
import styles from "./contact.module.css";
import section from "@/styles/section.module.css";

export const metadata = generatePageMetadata({
  title: "Contact",
  description:
    "Contact Dhruv Singhal, Assistant Product Manager at The Sleep Company, about product work or his case studies: email, phone, LinkedIn, GitHub and an FAQ.",
  path: "/contact",
});

export default function ContactPage() {
  // Built from the same FAQ_ITEMS the accordion renders, so the schema and
  // the visible answers cannot drift.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  // ContactPage carries the reachable channels themselves; the Person node in
  // the root layout stays the canonical identity.
  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Dhruv Singhal",
    url: absoluteUrl("/contact"),
    mainEntity: {
      "@type": "Person",
      name: SITE_NAME,
      url: SITE_URL,
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Recruiting and product enquiries",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        areaServed: "Worldwide",
        availableLanguage: ["English", "Hindi"],
      },
    },
  };

  return (
    <div className={styles.page}>
      <JsonLd id="contact-page-jsonld" data={contactPageJsonLd} />
      <JsonLd id="contact-faq-jsonld" data={faqJsonLd} />

      {/* The meta line says why to write; the FAQ below answers the common
          questions. He is employed: no job-seeking copy. */}
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
        title="Where to find me"
        subtitle="A question about one of these builds, a correction, or a conversation about product work: all good reasons to write."
        meta={AVAILABILITY}
      />

      {/* Form + direct channels, one spread */}
      <section className={section.section} aria-label="Ways to reach me">
        <div className={section.inner}>
          {/* Direct channels first in the DOM, so on a phone the Email card
              comes before a long form, and reading and Tab order agree. The
              two column labels are unnumbered because the desktop grid shows
              them in the opposite order. From 960px the grid pins the form back into the left
              column (see contact.module.css). */}
          <div className={styles.reachGrid}>
            {/* A plain group, not an <aside>: these links are the other half
                of the contact spread, not tangential content, and a
                complementary landmark nested in this region failed axe's
                landmark-complementary-is-top-level. */}
            <div className={styles.aside} role="group" aria-label="Direct contact links">
              <div className={styles.asideHeader}>
                <SectionLabel as="h2">Or reach out directly</SectionLabel>
              </div>
              <DirectLinks />
              <p className={styles.location}>Based in India · IST (UTC+5:30)</p>
            </div>
            <div className={styles.formColumn}>
              {/* h2 so heading navigation reaches the form; it looks like
                  the other section labels. */}
              <div className={styles.formHeader}>
                <SectionLabel as="h2">Write to me</SectionLabel>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={section.section} aria-labelledby="contact-faq-heading">
        <div className={section.inner}>
          <header className={section.header}>
            <SectionLabel index="01">FAQ</SectionLabel>
            <h2 className={section.title} id="contact-faq-heading">Common questions</h2>
          </header>
          <div className={section.measure}>
            <FAQAccordion />
          </div>
        </div>
      </section>
    </div>
  );
}
