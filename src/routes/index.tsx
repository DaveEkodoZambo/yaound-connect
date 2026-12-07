import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Landmark,
  Newspaper,
  Building2,
  MapPinned,
  ClipboardCheck,
  ExternalLink,
  Paperclip,
  Clock,
  History,
} from "lucide-react";

import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { AirQuality } from "@/components/site/AirQuality";
import { HeroSlider } from "@/components/site/HeroSlider";
import { HomeSections } from "@/components/site/HomeSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Communauté Urbaine de Yaoundé — Site officiel" },
      {
        name: "description",
        content:
          "Actualités, démarches et services de la Communauté Urbaine de Yaoundé : état civil, transports, propreté, vie citoyenne et agenda de la ville.",
      },
      { property: "og:title", content: "Communauté Urbaine de Yaoundé — Site officiel" },
      {
        property: "og:description",
        content:
          "Actualités, démarches et services de la Communauté Urbaine de Yaoundé : état civil, transports, propreté, vie citoyenne et agenda de la ville.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home_,
});

const QUICK_LINKS = [
  { icon: Newspaper, label: "Actualités et communiqués officiels" },
  {
    icon: History,
    label: "Maires de la Ville de Yaoundé et anciens élus de la Ville",
    to: "/institution/anciens-maires" as const,
  },
  { icon: Landmark, label: "Monuments emblématiques", to: "/monuments" as const },
  { icon: ClipboardCheck, label: "Suivi des actes d’urbanisme" },
  { icon: Building2, label: "Grands projets et réalisations urbaines", to: "/projets" as const },
  { icon: MapPinned, label: "Géoportail de la Ville", to: "/geoportail" as const },
];

const FIL_INFO = [
  {
    time: "11:15",
    lead: "Circulation au centre-ville.",
    text: "Des travaux d’entretien sont programmés sur le boulevard du 20-Mai. Les usagers sont invités à suivre les itinéraires indiqués sur place.",
    pinned: true,
  },
  {
    time: "12:56",
    lead: "Mémoire de Yaoundé.",
    text: "Découvrez l’histoire populaire de Laboratoire Méka, Titi Garage, Madagascar, Camp Sonel et dix-sept autres lieux emblématiques.",
  },
  {
    time: "12:00",
    lead: "Marchés de proximité.",
    text: "Les opérations de salubrité se poursuivent dans les marchés de quartier pour améliorer l’accueil des commerçants et des usagers.",
  },
  {
    time: "11:13",
    lead: "Sport dans les quartiers.",
    text: "Les terrains de proximité accueillent de nouvelles activités pour les jeunes, les familles et les associations sportives de la capitale.",
  },
  {
    time: "09:29",
    lead: "Borne Fontaine, une histoire d’eau.",
    text: "À Emana, le nom du carrefour rappelle les six fontaines publiques qui alimentaient autrefois quotidiennement les habitants.",
  },
  {
    time: "09:15",
    lead: "Yaoundé ville propre.",
    text: "Les équipes municipales renforcent le nettoyage des axes, des caniveaux et des espaces publics dans les sept arrondissements.",
  },
  {
    time: "01/09",
    lead: "Appel aux archives familiales.",
    text: "Photographies, plans et récits d’anciens habitants peuvent aider à documenter l’origine des noms populaires de la ville.",
  },
  {
    time: "01/09",
    lead: "Connaissez-vous Anne Rouge ?",
    text: "La recherche continue pour retrouver l’origine exacte du nom de la célèbre montée yaoundéenne.",
  },
];

function Home_() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="mx-auto flex max-w-[1600px] flex-col gap-10 px-4 py-10 lg:flow-root lg:px-8">
        {/* Fil info : flotte à droite ; les blocs suivants s’élargissent automatiquement sous lui */}
        <aside className="order-3 bg-surface p-6 lg:float-right lg:mb-10 lg:ml-10 lg:w-[320px] xl:w-[400px]">
          <h2 className="text-3xl text-accent-red">Fil info</h2>
          <ul className="mt-6 space-y-8">
            {FIL_INFO.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="shrink-0 text-accent-red">
                  {item.pinned ? <Paperclip className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                </span>
                <div className="min-w-0 border-l-2 border-accent-red pl-4">
                  <p className="text-[1.05rem] leading-relaxed text-accent-blue">
                    <span className="text-foreground/90">{item.time} </span>
                    <strong className="font-bold text-foreground">{item.lead}</strong> {item.text}
                  </p>
                  <a href="#" className="mt-3 inline-block link-more">
                    En savoir +
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <div className="order-1 grid grid-cols-1 gap-10 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)]">
          {/* Accès rapides */}
          <aside>
            <h2 className="text-center text-2xl">Accès rapides</h2>
            <ul className="mt-6 space-y-2">
              {QUICK_LINKS.map(({ icon: Icon, label, ...item }) => (
                <li key={label}>
                  {"to" in item ? (
                    <Link
                      to={item.to}
                      className="flex items-start gap-3 bg-surface px-4 py-4 text-[0.95rem] leading-snug text-brand transition-colors hover:bg-border/60"
                    >
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.75} />
                      <span className="min-w-0">
                        {label} <ExternalLink className="mb-0.5 inline h-3.5 w-3.5" />
                      </span>
                    </Link>
                  ) : (
                    <a
                      href="#"
                      className="flex items-start gap-3 bg-surface px-4 py-4 text-[0.95rem] leading-snug text-brand transition-colors hover:bg-border/60"
                    >
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand" strokeWidth={1.75} />
                      <span className="min-w-0">
                        {label} <ExternalLink className="mb-0.5 inline h-3.5 w-3.5" />
                      </span>
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <AirQuality />
            </div>
          </aside>

          {/* Flux principal */}
          <div>
            {/* À la une */}
            <article>
              <HeroSlider />
              <div className="relative z-10 -mt-8 bg-background pt-6 sm:-mt-24 sm:ml-10 sm:pl-8 sm:pr-10 sm:pt-10">
                <div className="flex flex-wrap items-center gap-5">
                  <span className="eyebrow text-accent-red">À la une</span>
                  <span className="eyebrow text-accent-blue">Histoire de la ville</span>
                </div>
                <Link to="/histoire/21-lieux-emblematiques-yaounde" className="group block">
                  <h1 className="mt-4 max-w-[16ch] text-4xl leading-[1.05] group-hover:text-accent-red sm:text-5xl lg:text-[3.5rem]">
                    21 lieux emblématiques qui racontent l’histoire de Yaoundé
                  </h1>
                </Link>
                <p className="mt-6 max-w-[46ch] text-[1.05rem] leading-relaxed text-foreground/85">
                  Les noms de quartiers, rues et carrefours témoignent de personnages, d’activités,
                  d’événements et des grandes transformations de la capitale camerounaise…
                </p>
                <Link
                  to="/histoire/21-lieux-emblematiques-yaounde"
                  className="mt-5 inline-block link-more"
                >
                  Lire le dossier
                </Link>
              </div>
            </article>
          </div>
        </div>

        {/* Sections : occupent la colonne de gauche et le flux central, sans vide à gauche */}
        <div className="order-2 lg:mt-10">
          <HomeSections />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
