import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getServerLanguage } from "@/lib/server-language";

export const metadata: Metadata = {
  title: "The story behind Myunibanner",
  description: "Why I built Myunibanner, how it works, and what I learned along the way.",
};

export default async function AboutPage() {
  const lang = await getServerLanguage();
  const tr = <T,>(en: T, no: T) => (lang === "no" ? no : en);
  return <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
    <Header />
    <main className="mx-auto w-full max-w-7xl px-6 pb-20 pt-14 sm:pt-20 md:px-12">
      <header className="text-center">
        <p className="text-sm text-slate-500">{tr("A project by Oscar", "Et prosjekt av Oscar")}</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">{tr(<>A better banner.<br /><span className="text-blue-600">Less effort.</span></>, <>Et bedre banner.<br /><span className="text-blue-600">Mindre jobb.</span></>)}</h1>
        <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg">{tr("I built Myunibanner to help students create a university LinkedIn banner in a few clicks.", "Jeg laget Myunibanner for å hjelpe studenter med å lage et LinkedIn-banner for universitetet sitt med noen få klikk.")}</p>
      </header>
      <div className="mt-12 space-y-9 sm:mt-14 sm:space-y-10">
        <section aria-labelledby="why">
          <h2 id="why" className="text-xl font-bold">{tr("Why I made it", "Hvorfor jeg laget det")}</h2>
          <p className="mt-3 leading-relaxed text-slate-600">{tr("Finding a sharp university logo, a good campus photo and putting them together in Photoshop takes more effort than it should. AI can help, but you still need to check the logo and adjust the result.", "Å finne en skarp universitetslogo og et godt campusbilde, og sette dem sammen i Photoshop, tar mer tid enn det burde. AI kan hjelpe, men du må fortsatt sjekke logoen og justere resultatet.")}</p>
          <p className="mt-3 leading-relaxed text-slate-600">{tr("I wanted to bring those steps into one place: choose your school, pick a design and download. The goal was a banner in about a minute.", "Jeg ville samle stegene på ett sted: velg skole, velg design og last ned. Målet var et banner på omtrent ett minutt.")}</p>
        </section>
        <section aria-labelledby="build">
          <h2 id="build" className="text-xl font-bold">{tr("How it works", "Slik fungerer det")}</h2>
          <p className="mt-3 leading-relaxed text-slate-600">{tr("Logos and campus photos are prepared ahead of time so the editor can load smaller files. You see changes live, your draft stays on your device, and the finished banner exports in your browser as a 1584 × 396 PNG. No account needed.", "Logoer og campusbilder klargjøres på forhånd, så editoren kan laste mindre filer. Du ser endringene med en gang, utkastet blir på enheten din, og det ferdige banneret lages i nettleseren som en PNG på 1584 × 396. Ingen konto nødvendig.")}</p>
          <dl className="mt-5 grid gap-x-5 gap-y-3 border-l-2 border-blue-100 pl-4 text-sm sm:grid-cols-[7rem_1fr]">
            <dt className="font-medium text-slate-900">{tr("Written in", "Skrevet i")}</dt>
            <dd className="-mt-2 leading-relaxed text-slate-600 sm:mt-0">{tr("TypeScript and JavaScript, with HTML and CSS", "TypeScript og JavaScript, med HTML og CSS")}</dd>
            <dt className="font-medium text-slate-900">{tr("Built with", "Bygget med")}</dt>
            <dd className="-mt-2 leading-relaxed text-slate-600 sm:mt-0">{tr("Next.js, React and Tailwind CSS", "Next.js, React og Tailwind CSS")}</dd>
            <dt className="font-medium text-slate-900">{tr("Under the hood", "Under panseret")}</dt>
            <dd className="-mt-2 leading-relaxed text-slate-600 sm:mt-0">{tr("Sharp for image preparation, html-to-image for export, IndexedDB for drafts. Hosted on Vercel.", "Sharp for bildeklargjøring, html-to-image for eksport, IndexedDB for utkast. Driftet på Vercel.")}</dd>
          </dl>
        </section>
        <section aria-labelledby="learned">
          <h2 id="learned" className="text-xl font-bold">{tr("What I learned", "Hva jeg lærte")}</h2>
          <p className="mt-3 leading-relaxed text-slate-600">{tr("I tried selling access to schools, but the schools I approached were not willing to pay. Something useful for students was not necessarily a budget priority for a university.", "Jeg prøvde å selge tilgang til skoler, men skolene jeg kontaktet ville ikke betale. Noe som er nyttig for studenter, er ikke nødvendigvis en budsjettprioritet for et universitet.")}</p>
          <p className="mt-3 leading-relaxed text-slate-600">{tr("Next time, I would test willingness to pay earlier. For now, I’m keeping the tool simple and working on better asset coverage and reliability.", "Neste gang ville jeg testet betalingsvilje tidligere. Foreløpig holder jeg verktøyet enkelt og jobber med flere skoler og bedre stabilitet.")}</p>
        </section>
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-slate-200 pt-8">
        <Link href="/build" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-700">{tr("Create your banner", "Lag banneret ditt")} <ArrowUpRight size={17} /></Link>
        <a href="https://www.linkedin.com/in/oscar-wold-skaarderud-613644340" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-600 hover:text-blue-600">{tr("Get in touch ↗", "Ta kontakt ↗")}</a>
      </div>
      <p className="mt-7 text-xs leading-relaxed text-slate-500">{tr("An independent project. Not affiliated with or endorsed by the universities shown.", "Et uavhengig prosjekt. Ikke tilknyttet eller godkjent av universitetene som vises.")}</p>
    </main>
    <Footer />
  </div>;
}
