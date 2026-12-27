import Link from "next/link";

export const BUSINESS = {
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": "https://www.oplevermeester.nl/#bedrijf",
  name: "OpleverMeester",
  url: "https://www.oplevermeester.nl/",
  telephone: "+31645316851",
  email: "info@oplevermeester.nl",
  areaServed: [
    { "@type": "AdministrativeArea", name: "Groningen" },
    { "@type": "AdministrativeArea", name: "Friesland" },
    { "@type": "AdministrativeArea", name: "Drenthe" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+31645316851",
    email: "info@oplevermeester.nl",
    contactType: "customer service",
    availableLanguage: "nl",
  },
};

export function BusinessJsonLd() {
  const data = { "@context": "https://schema.org", ...BUSINESS };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g,"\\u003c") }} />;
}

export default function ServiceContact({ name, path, description, prompt }: {
  name: string; path: string; description: string; prompt: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: "https://www.oplevermeester.nl" + path,
    provider: BUSINESS,
    areaServed: BUSINESS.areaServed,
  };
  return (
    <section aria-labelledby="direct-contact" className="bg-surface-light py-10 md:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g,"\\u003c") }} />
      <div className="container-om max-w-5xl">
        <h2 id="direct-contact" className="font-display text-2xl font-semibold text-navy">Direct contact met OpleverMeester</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">{prompt} We werken in Groningen, Friesland en Drenthe.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <a className="rounded-om border border-surface-mid bg-white p-4 text-navy hover:border-orange" href="tel:+31645316851"><span className="block text-xs text-muted">Bellen</span><strong className="block mt-1">06 45 31 68 51</strong></a>
          <a className="rounded-om border border-surface-mid bg-white p-4 text-navy hover:border-orange" href="https://wa.me/31645316851"><span className="block text-xs text-muted">WhatsApp</span><strong className="block mt-1">Stuur een bericht</strong></a>
          <a className="rounded-om border border-surface-mid bg-white p-4 text-navy hover:border-orange break-words" href="mailto:info@oplevermeester.nl"><span className="block text-xs text-muted">E-mail</span><strong className="block mt-1">info@oplevermeester.nl</strong></a>
        </div>
        <Link href="/contact" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-navy hover:text-orange">Alle contactmogelijkheden</Link>
      </div>
    </section>
  );
}