import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/Contact";
import ServiceContact from "@/components/ServiceContact";
import VisualProof from "@/components/VisualProof";
import CompactHeader from "@/components/CompactHeader";

export const metadata: Metadata = {
  title: "Woningontruiming voor bewindvoerders en curatoren",
  description: "OpleverMeester regelt voor bewindvoerders en curatoren woningontruiming, afvoer en oplevering vanuit één aanspreekpunt.",
  alternates: { canonical: "/zakelijk/bewindvoerders-en-curatoren" },
};

export default function Page() {
  return <>
    <CompactHeader ctaLabel="Zakelijke intake" />
    <main>
      <section className="bg-navy py-16 text-white md:py-24"><div className="container-om max-w-5xl"><p className="text-sm font-semibold uppercase tracking-[0.14em] text-orange-light">Voor bewindvoerders en curatoren</p><h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight md:text-6xl">Een dossier vraagt uitvoering. Wij brengen de praktische oplevering terug tot één aanspreekpunt.</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">Wanneer een woning of ruimte moet worden leeggehaald en opgeleverd, organiseert OpleverMeester de uitvoering op basis van het dossier, de locatie en de afgesproken eindstaat. Eén vast aanspreekpunt bewaakt toegang, planning, werkzaamheden en terugkoppeling.</p><div className="mt-8 flex flex-wrap gap-3"><a href="#intake" className="inline-block rounded-om bg-orange px-7 py-3.5 font-semibold text-white">Bespreek een dossier</a><Link href="/zakelijk/bewindvoerders-en-curatoren/woning-opleveren" className="inline-block rounded-om border border-white/30 px-7 py-3.5 font-semibold text-white">Bekijk wat u eerst nodig heeft →</Link></div></div></section>
      <VisualProof src="/images/visual-proof/bewindvoerders-curatoren.webp" alt="Werkplek met dossiers, laptop, telefoon en bril" eyebrow="Van dossier naar uitvoering" title="De praktische opdracht snel helder krijgen." text="Adres, toegang, termijn, contactpersonen en bijzondere aandachtspunten vormen samen een concrete opdracht die uitvoerbaar en controleerbaar blijft." considerations={["Toestemming en contactpersoon", "Toegang en sleutelbeheer", "Termijn en gewenste eindstaat"]} imageFirst variant="compact" />
      <section className="bg-white py-16 md:py-20"><div className="container-om grid gap-8 md:grid-cols-3">{[["Dossiergericht starten","We brengen adres, toegang, contactpersonen, termijn en bijzondere aandachtspunten eerst helder in kaart."],["Uitvoering bundelen","We bundelen leeghalen, afvoer, schoonmaak en afgesproken herstelpunten in één uitvoeringsopdracht."],["Duidelijke afstemming","We leggen scope, planning en prijs vast voordat werkzaamheden starten."]].map(([t,b])=><div key={t} className="rounded-om border border-surface-mid p-6"><h2 className="font-display text-xl font-semibold text-navy">{t}</h2><p className="mt-2 text-sm leading-relaxed text-muted">{b}</p></div>)}</div></section>
      <section className="bg-surface-light py-16 md:py-20"><div className="container-om max-w-4xl"><h2 className="font-display text-3xl font-semibold text-navy">Heeft u al een woning, inspectierapport of sleuteltermijn?</h2><p className="mt-4 leading-relaxed text-muted">Gebruik onze praktische route om te bepalen welke informatie nodig is bij een woning die leeg moet, openstaande opleverpunten, achterblijvende inboedel of een naderende sleuteloverdracht.</p><Link href="/zakelijk/bewindvoerders-en-curatoren/woning-opleveren" className="mt-6 inline-block font-semibold text-orange">Naar de praktische opleverroute →</Link></div></section>
      <section className="bg-white py-16 md:py-20"><div className="container-om max-w-4xl"><h2 className="font-display text-3xl font-semibold text-navy">Duidelijke uitvoering per dossier.</h2><p className="mt-4 leading-relaxed text-muted">We leggen vooraf vast wat onderdeel is van de opdracht, welke eindstaat is afgesproken, wie toegang regelt en wanneer de ruimte gereed moet zijn. Foto&apos;s, terugkoppeling of rapportage nemen we mee wanneer dat onderdeel is van de gemaakte afspraak.</p></div></section>
      <ServiceContact name="Woningontruiming voor bewindvoerders en curatoren" path="/zakelijk/bewindvoerders-en-curatoren" description="Praktische woningontruiming, afvoer, schoonmaak en afgesproken opleverpunten op basis van het dossier." prompt="Heeft u een woning die leeg moet, een inspectierapport of een sleuteltermijn? Bespreek de praktische opdracht zonder gevoelige dossiergegevens." />
      <Contact />
    </main>
  </>;
}
