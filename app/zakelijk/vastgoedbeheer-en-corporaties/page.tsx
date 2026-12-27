import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/Contact";
import ServiceContact from "@/components/ServiceContact";
import CompactHeader from "@/components/CompactHeader";

export const metadata: Metadata = {
  title: "Mutatieoplevering en woningontruiming voor vastgoedbeheer",
  description: "Mutatiewoning leeg en opleverklaar in Groningen, Friesland of Drenthe? OpleverMeester helpt met woningontruiming, afvoer, schoonmaak en afgesproken herstelpunten.",
  alternates: { canonical: "/zakelijk/vastgoedbeheer-en-corporaties" },
};

export default function Page() {
  return <>
    <CompactHeader ctaLabel="Zakelijke intake" />
    <main>
      <section className="bg-navy py-16 text-white md:py-24"><div className="container-om max-w-5xl"><p className="text-sm font-semibold uppercase tracking-[0.14em] text-orange-light">Voor vastgoedbeheer en corporaties</p><h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight md:text-6xl">Mutatiewoning leeg en klaar voor de volgende bewoner.</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">OpleverMeester regelt de praktische uitvoering tussen twee gebruikers: leeghalen, afvoer, schoonmaak en afgesproken opleverpunten. Eén vast aanspreekpunt bewaakt scope, planning, toegang en overdracht.</p><a href="#intake" className="mt-8 inline-block rounded-om bg-orange px-7 py-3.5 font-semibold text-white">Bespreek een opdracht</a></div></section>
      <section className="bg-white py-16 md:py-20"><div className="container-om grid gap-8 md:grid-cols-3">{[["Mutatie of leegstand","We starten vanuit de daadwerkelijke staat van de ruimte en de afgesproken eindstaat."],["Eén uitvoeringsplan","We bundelen de afgesproken werkzaamheden zodat u niet zelf meerdere uitvoerende partijen hoeft aan te sturen."],["Herhaalbare samenwerking","Bij terugkerende opdrachten standaardiseren we werkwijze en informatiebehoefte waar dat praktisch voordeel oplevert."]].map(([t,b])=><div key={t} className="rounded-om border border-surface-mid p-6"><h2 className="font-display text-xl font-semibold text-navy">{t}</h2><p className="mt-2 text-sm leading-relaxed text-muted">{b}</p></div>)}</div></section>
      <section className="bg-surface-light py-16 md:py-20"><div className="container-om max-w-4xl"><h2 className="font-display text-3xl font-semibold text-navy">Uw opleverproces is leidend.</h2><p className="mt-4 leading-relaxed text-muted">We sluiten de opdracht aan op uw inspectiepunten, sleutelbeheer, rapportage en kwaliteitscontrole. Vooraf leggen we vast welke onderdelen bij de opdracht horen en welke eindstaat u verwacht.</p></div></section>
      <section className="bg-white py-12 md:py-16"><div className="container-om max-w-4xl"><h2 className="font-display text-3xl font-semibold text-navy">Wat heeft u nodig voor een mutatieopdracht?</h2><p className="mt-4 leading-relaxed text-muted">Voor een concrete opdracht bespreken we de huidige staat, het adres, de toegangsroute, de sleuteltermijn en de gewenste eindstaat. U bepaalt welke inspectiepunten tot de opdracht horen. We stemmen de prijs en uitvoerbare planning af voordat de werkzaamheden starten.</p><div className="mt-5 grid gap-4 sm:grid-cols-2"><div className="rounded-om border border-surface-mid p-5"><h3 className="font-semibold text-navy">Leeg en bezemschoon</h3><p className="mt-2 text-sm leading-relaxed text-muted">Afvoer van achtergebleven inboedel en schoonmaak volgens de afgesproken oplevereisen.</p></div><div className="rounded-om border border-surface-mid p-5"><h3 className="font-semibold text-navy">Inspectie en herstelpunten</h3><p className="mt-2 text-sm leading-relaxed text-muted">Afgesproken vloer- of herstelwerk meenemen in het uitvoeringsplan. Rapportage en terugkoppeling leggen we vooraf vast.</p></div></div><div className="mt-6 flex flex-wrap gap-4"><Link className="font-semibold text-navy hover:text-orange" href="/huurwoning-opleveren">Huurwoning opleveren</Link><Link className="font-semibold text-navy hover:text-orange" href="/vloer-verwijderen-oplevering">Vloer verwijderen</Link><Link className="font-semibold text-navy hover:text-orange" href="/inspectierapport-woning-wat-nu">Inspectiepunten</Link></div></div></section>
      <ServiceContact name="Mutatieoplevering voor vastgoedbeheer en woningcorporaties" path="/zakelijk/vastgoedbeheer-en-corporaties" description="Woningontruiming, afvoer, schoonmaak en afgesproken herstelpunten tussen twee gebruikers, afgestemd op inspectie en sleuteloverdracht." prompt="Heeft u een mutatiewoning, leegstand of een concrete sleuteltermijn? We bespreken de scope, toegang, oplevereisen en gewenste datum." />
      <Contact />
    </main>
  </>;
}
