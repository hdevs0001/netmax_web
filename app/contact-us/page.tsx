import type { Metadata } from "next";
import { SiteHeader } from "@/components/header/site-header";
import {
  ContactHero,
  QuickContacts,
  ContactDetails,
  ContactAbout,
  ContactClosing,
} from "@/components/contact/contact-sections";
import {
  ContactDepartments,
  ContactFaq,
  ContactProgress,
} from "@/components/contact/contact-interactions";
import { SiteFooter } from "@/components/sections/site-footer";
import { StickyCallBar } from "@/components/sticky-call-bar";
import { contactPage } from "@/data/contact";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: contactPage.title,
  description: contactPage.description,
  alternates: { canonical: "/contact-us" },
  openGraph: {
    title: contactPage.title,
    description: contactPage.description,
    url: "/contact-us",
    type: "website",
  },
};

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "EducationalOrganization"],
        name: site.name,
        url: site.url,
        telephone: site.phone,
        email: site.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "SCO 112-113, 1st Floor, Sector 34A",
          addressLocality: "Chandigarh",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: site.geo.lat,
          longitude: site.geo.lng,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: contactPage.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <ContactProgress />
      <SiteHeader />
      <main id="main">
        <ContactHero />
        <QuickContacts />
        <ContactDetails />
        <ContactDepartments />
        <ContactAbout />
        <ContactFaq />
        <ContactClosing />
      </main>
      <SiteFooter />
      <StickyCallBar />
    </>
  );
}
// +919652770014