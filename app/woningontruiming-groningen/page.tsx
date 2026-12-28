import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ServiceContact from "@/components/ServiceContact";

export const metadata: Metadata = {
  title: "Woningontruiming Groningen | Vanaf ?595 incl. btw",
  description: "Woningontruiming in Groningen: woning en berging leeghalen, inboedel afvoeren en bezemschoon opleveren waar afgesproken. Indicatie vanaf ?595 incl. btw.",
  alternates: { canonical: "/woningontruiming-groningen" },
  openGraph: {
    title: "Woningontruiming Groningen | OpleverMeester",
    description: "Woningontruiming, afvoer en bezemschoon opleveren volgens afspraak in Groningen en omgeving.",
    url: "https://www.oplevermeester.nl/woningontruiming-groningen",
    type: "website",
    locale: "nl_NL",
  },
};

export default function WoningontruimingGroningenPage() {
  return <>
    <Header />
    <main>
      <section className="bg-navy py-16 text-white md:py-24">
        <div className="container-om max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-orange-light">Lokaal aanspreekpunt � Groningen</p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(1.5rem,7.5vw,2.25rem)] font-semibold leading-tight tracking-tight break-words md:text-6xl">Woningontruiming in Groningen, van leeghalen tot bezemschoon opleveren</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/75 md:mt-6 md:text-xl">OpleverMeester is gevestigd in Groningen en werkt in Groningen, Friesland en Drenthe. We kunnen woning en berging leeghalen, inboedel afvoeren en bezemschoon opleveren. Vloerwerk, extra schoonmaak en klein herstel spreken we vooraf af.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#intake" className="rounded-om bg-orange px-7 py-3.5 font-semibold text-white hover:bg-orange-light">Start intake</a><a href="tel:+31645316851" className="rounded-om border border-white/25 px-7 py-3.5 font-semibold text-white">Bel 06 45 31 68 51</a></div>
          <p className="mt-4 max-w-3xl text-sm text-white/75">Indicatie voor een compacte opdracht: vanaf ?595 inclusief btw. De uiteindelijke projectprijs hangt af van uw situatie en het afgesproken werk.</p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-om grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-sm font-semibold text-orange">Groningen in de praktijk</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy">Bereikbaarheid telt mee in de planning.</h2><p className="mt-4 leading-relaxed text-muted">Een appartement in de stad vraagt een andere aanpak dan een eengezinswoning in een omliggende plaats. Daarom vragen we in de intake naar verdieping, lift, oppervlakte, hoeveelheid inboedel en de opleverdatum. Geef ook door of een voertuig dicht bij de woning kan laden en of er beperkte toegangstijden zijn.</p></div>
          <div className="grid gap-5 md:grid-cols-2">{[
            ["Stad Groningen", "Bij appartementen, bovenwoningen en woningen met beperkte laadruimte nemen we toegang en loopafstand direct mee in de inschatting."],
            ["Haren & Hoogezand", "Bij een verhuizing of einde huur kunnen leeghalen, afvoer en schoon opleveren in ��n traject worden gecombineerd."],
            ["Winsum & omliggende dorpen", "Ook buiten de stad begint de planning bij omvang, bereikbaarheid en wat er bij overdracht echt gereed moet zijn."],
            ["Delfzijl & Eemsdelta", "Een vaste einddatum of sleuteloverdracht? Geef die meteen door zodat we eerst de haalbaarheid beoordelen."],
          ].map(([title, body]) => <article key={title} className="rounded-om border border-surface-mid bg-surface-light p-6"><h3 className="font-display text-lg font-semibold text-navy">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{body}</p></article>)}</div>
        </div>
      </section>

      <section className="bg-surface-light py-16 md:py-20"><div className="container-om max-w-5xl"><p className="text-sm font-semibold text-orange">Wat kan in ��n opdracht</p><h2 className="mt-2 font-display text-3xl font-semibold text-navy">Niet alleen leeghalen, maar toewerken naar overdracht.</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{["Woning en berging leeghalen","Inboedel en restmateriaal afvoeren","Afgesproken vloeren of losse onderdelen verwijderen","Kleine herstelpunten organiseren","Bezemschoon of verder schoon opleveren","Planning en eindcontrole vanuit ��n aanspreekpunt"].map((item)=><div key={item} className="rounded-om border border-surface-mid bg-white p-5 text-sm font-medium text-navy">{item}</div>)}</div><p className="mt-6 text-sm text-muted">We leggen vooraf vast wat mag blijven, wat weg moet en hoe de woning moet worden achtergelaten. Bezemschoon betekent dat de afgesproken ruimtes leeg zijn en los vuil is verwijderd. Grondige schoonmaak, vloerwerk en herstel zijn afzonderlijke afspraken, niet automatisch inbegrepen.</p></div></section>

      <section className="bg-white py-12 md:py-16">
        <div className="container-om max-w-5xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-navy">Wat kost een woningontruiming in Groningen?</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">Voor een beperkte ontruiming, kleine ruimte of enkele opleverpunten geldt een indicatieve projectprijs vanaf ?595 inclusief 21% btw. Dat is een prijsanker, geen vaste offerte voor een volledige woning. De prijs hangt af van:</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
            <li>Hoeveelheid inboedel, oppervlakte en wat bewaard moet blijven.</li>
            <li>Verdieping, lift, loopafstand en mogelijkheden om te laden.</li>
            <li>Afvoer, stortkosten, materialen, gewenste opleverstaat en eventuele extra werkzaamheden.</li>
            <li>De gewenste opleverdatum en beschikbare planning.</li>
          </ul>
          <p className="mt-5 text-muted">Via de intake maken we een inschatting. U weet v��r akkoord welk werk en welke kosten in de projectprijs vallen. <Link href="/kosten-woningontruiming" className="font-semibold text-navy underline decoration-orange underline-offset-4">Bekijk de projectprijzen en voorwaarden.</Link></p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-om border border-surface-mid bg-surface-light p-6"><h3 className="font-display text-xl font-semibold text-navy">Huurwoning opleveren?</h3><p className="mt-2 leading-relaxed text-muted">Neem het inspectierapport van uw verhuurder erbij. Zo weten we welke vloerbedekking en andere onderdelen mogen blijven en wanneer de sleutels ingeleverd moeten worden.</p><Link href="/huurwoning-opleveren" className="mt-4 inline-block font-semibold text-navy underline decoration-orange underline-offset-4">Huurwoning opleveren</Link></article>
            <article className="rounded-om border border-surface-mid bg-surface-light p-6"><h3 className="font-display text-xl font-semibold text-navy">Een woning na overlijden leeghalen?</h3><p className="mt-2 leading-relaxed text-muted">Bepaal eerst met de bevoegde betrokkenen welke persoonlijke spullen en documenten bewaard moeten worden. Deel daarna de ruimtes, toegang en overdrachtsdatum met ons.</p><Link href="/huis-leeghalen-na-overlijden" className="mt-4 inline-block font-semibold text-navy underline decoration-orange underline-offset-4">Huis leeghalen na overlijden</Link></article>
          </div>
        </div>
      </section>

      <ServiceContact name="Woningontruiming in Groningen" path="/woningontruiming-groningen" description="Woning en berging leeghalen, afgesproken inboedel afvoeren en bezemschoon opleveren; extra werkzaamheden vooraf afstemmen." prompt="Stuur uw woonplaats, opleverdatum en eventueel foto's van de ruimtes voor een eerste inschatting van de woningontruiming." />
      <Contact />
    </main>
    <Footer />
  </>;
}
