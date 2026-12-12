import type { Metadata } from "next";
import Contact from "@/components/Contact";
import CompactHeader from "@/components/CompactHeader";

export const metadata: Metadata = {
  title: "Woningoplevering voor vastgoedbeheerders in Noord-Nederland",
  description: "Oplevering tussen twee huurders in Groningen, Friesland en Drenthe. Ontruiming, schoonmaak en afgesproken herstel onder één opdracht, met fotoverslag.",
  alternates: { canonical: "/zakelijk/vastgoedbeheer-en-corporaties" },
};

export default function Page() {
  return <>
    <CompactHeader ctaLabel="Zakelijke intake" />
    <main>
      <section className="bg-navy py-16 text-white md:py-24"><div className="container-om max-w-5xl"><p className="text-sm font-semibold uppercase tracking-[0.14em] text-orange-light">Voor vastgoedbeheer en corporaties</p><h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight md:text-6xl">Opleverklaar vóór de volgende sleuteloverdracht.</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">OpleverMeester regelt de praktische uitvoering tussen twee gebruikers: leeghalen, afvoer, schoonmaak en afgesproken opleverpunten. Eén vast aanspreekpunt bewaakt scope, planning, toegang en overdracht.</p><a href="#intake" className="mt-8 inline-block rounded-om bg-orange px-7 py-3.5 font-semibold text-white">Bespreek één adres</a></div></section>
      <section className="bg-white py-16 md:py-20"><div className="container-om grid gap-8 md:grid-cols-3">{[["Mutatie of leegstand","We starten vanuit de daadwerkelijke staat van de ruimte en de afgesproken eindstaat."],["Eén uitvoeringsplan","We bundelen de afgesproken werkzaamheden zodat u niet zelf meerdere uitvoerende partijen hoeft aan te sturen."],["Herhaalbare samenwerking","Bij terugkerende opdrachten standaardiseren we werkwijze en informatiebehoefte waar dat praktisch voordeel oplevert."]].map(([t,b])=><div key={t} className="rounded-om border border-surface-mid p-6"><h2 className="font-display text-xl font-semibold text-navy">{t}</h2><p className="mt-2 text-sm leading-relaxed text-muted">{b}</p></div>)}</div></section>
      <section className="bg-surface-light py-16 md:py-20"><div className="container-om max-w-4xl"><h2 className="font-display text-3xl font-semibold text-navy">Uw opleverproces is leidend.</h2><p className="mt-4 leading-relaxed text-muted">We sluiten de opdracht aan op uw inspectiepunten, sleutelbeheer, rapportage en kwaliteitscontrole. Vooraf leggen we vast welke onderdelen bij de opdracht horen en welke eindstaat u verwacht.</p></div></section>
      <section className="bg-white py-16 md:py-20" aria-labelledby="proefopdracht">
        <div className="container-om max-w-4xl">
          <h2 id="proefopdracht" className="font-display text-3xl font-semibold text-navy">Begin met één adres</h2>
          <p className="mt-4 leading-relaxed text-muted">Is er na de eindinspectie nog werk nodig? Geef de plaats, de datum van de sleuteloverdracht en de openstaande inspectiepunten door. Overzichtsfoto’s van de ruimte helpen; laat persoonsgegevens en herkenbare bewoners buiten beeld.</p>
          <p className="mt-4 leading-relaxed text-muted">We spreken vooraf af wat weg moet, wat blijft en wat we schoonmaken of herstellen. Na afloop ziet u per afgesproken punt wat is uitgevoerd en wat eventueel nog openstaat.</p>
          <details className="mt-6 rounded-om border border-surface-mid p-5">
            <summary className="cursor-pointer font-semibold text-navy">Bekijk een voorbeeld van de terugkoppeling</summary>
            <p className="mt-3 text-sm text-muted">Fictief voorbeeld, zonder adres of bewonersgegevens:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
              <li>Woonkamer: achtergebleven kast afgevoerd. Voor- en nafoto toegevoegd.</li>
              <li>Keuken: kastjes leeg en schoongemaakt. Eindfoto toegevoegd.</li>
              <li>Slaapkamer: vloer blijft volgens afspraak. Geen herstel uitgevoerd.</li>
            </ul>
          </details>
        </div>
      </section>
      <Contact />
    </main>
  </>;
}
