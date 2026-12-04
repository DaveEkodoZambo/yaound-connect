import { Link } from "@tanstack/react-router";
import { Map, Landmark, Building2, Users, Search, MessageSquare, Newspaper, ClipboardCheck, Ruler, Heart, Share2, MapPin, CalendarDays, ArrowRight } from "lucide-react";
import mobilite from "@/assets/yaounde-mobilite.jpg";
import marche from "@/assets/yaounde-marche.jpg";
import stade from "@/assets/yaounde-stade.jpg";
import eau from "@/assets/yaounde-eau.jpg";
import parc from "@/assets/yaounde-espace-vert.jpg";
import { pois } from "@/data/geoportail";
import { urbanProjects } from "@/data/urban-projects";
import { monuments } from "@/data/monuments";

function Head({ n, kicker, title, sub }: { n: number; kicker: string; title: string; sub: string }) {
  return <div className="flex items-start gap-4">
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-red font-display text-lg font-black text-brand-foreground">{n}</span>
    <div>
      <p className="flex items-center gap-2 eyebrow text-accent-red">{kicker}<span className="inline-flex h-1 w-10 overflow-hidden"><i className="flex-1 bg-success" /><i className="flex-1 bg-accent-red" /><i className="flex-1 bg-warning" /></span></p>
      <h2 className="mt-1 text-3xl leading-tight">{title}</h2>
      <p className="mt-1 text-muted-foreground">{sub}</p>
    </div>
  </div>;
}

const STATS = [
  { icon: Ruler, label: "Superficie", value: "≈ 300 km²" },
  { icon: Users, label: "Habitants estimés", value: "≈ 4 M" },
  { icon: Building2, label: "Arrondissements", value: "7" },
  { icon: MapPin, label: "Lieux sur le Géoportail", value: String(pois.length) },
];

const USAGES = [
  { icon: Map, t: "Explorer la carte", d: "Monuments, hôpitaux, marchés, hôtels : trouvez un lieu en un clic.", to: "/geoportail" as const },
  { icon: Landmark, t: "Découvrir les monuments", d: `${monuments.length} monuments emblématiques et leur histoire.`, to: "/monuments" as const },
  { icon: Building2, t: "Suivre les grands projets", d: `${urbanProjects.length} projets urbains : budgets, financements, calendrier.`, to: "/projets" as const },
  { icon: Users, t: "Connaître vos maires", d: "Le maire actuel et ses prédécesseurs, avec leurs réalisations.", to: "/institution/anciens-maires" as const },
  { icon: Newspaper, t: "Lire l’histoire de la ville", d: "21 lieux populaires qui racontent Yaoundé.", to: "/histoire/21-lieux-emblematiques-yaounde" as const },
  { icon: ClipboardCheck, t: "Suivre un acte d’urbanisme", d: "Permis de construire, certificats et autorisations." },
  { icon: Search, t: "Trouver un service", d: "État civil, salubrité, fourrière, espaces commerciaux." },
  { icon: MessageSquare, t: "Signaler un problème", d: "Voirie, éclairage, déchets : prévenez les services." },
];

const AGENDA = [
  { m: "DÉC.", d: "08", t: "Réunion de quartier : voirie et assainissement", p: "Mvog-Ada · 10 h" },
  { m: "DÉC.", d: "12", t: "Journée Yaoundé ville propre", p: "7 arrondissements · 7 h" },
  { m: "DÉC.", d: "16", t: "Présentation du projet Cœur de Ville", p: "Hôtel de Ville · 14 h" },
  { m: "DÉC.", d: "20", t: "Tournoi de football des quartiers", p: "Stade Malien · 15 h" },
];

const NEWS = [
  { img: mobilite, tag: "Mobilité", date: "28 nov. 2026", t: "Mobilité urbaine : mieux circuler sur les grands axes de la capitale" },
  { img: marche, tag: "Salubrité", date: "25 nov. 2026", t: "Marchés de quartier : proximité, produits locaux et salubrité" },
  { img: stade, tag: "Histoire", date: "20 nov. 2026", t: "Stade Malien : un héritage de la CAN 1972 au cœur de Nkoldongo" },
  { img: eau, tag: "Mémoire", date: "15 nov. 2026", t: "Borne Fontaine : quand six points d’eau donnaient leur nom à Emana" },
];

const card = "border border-border bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md";

export function HomeSections() {
  return <div className="mt-16 space-y-16">
    <section>
      <Head n={1} kicker="La ville en chiffres" title="Yaoundé en quelques chiffres" sub="Quelques repères sur la capitale aux sept collines." />
      <div className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {STATS.map(({ icon: I, label, value }) => <div key={label} className={`${card} p-5`}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-red/10 text-accent-red"><I className="h-4 w-4" /></span>
          <p className="mt-3 text-sm text-muted-foreground">{label}</p>
          <p className="font-display text-3xl font-black text-accent-red">{value}</p>
        </div>)}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Chiffres indicatifs, à confirmer par les services de la Communauté Urbaine.</p>
    </section>

    <section>
      <Head n={2} kicker="Les usages" title="Ce que vous pouvez faire" sub="Des accès simples pour les habitants, les entreprises et les visiteurs." />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {USAGES.map(({ icon: I, t, d, ...r }) => {
          const inner = <><span className="grid h-9 w-9 place-items-center rounded-full bg-accent-red/10 text-accent-red"><I className="h-4 w-4" /></span>
            <h3 className="mt-3 text-base font-bold leading-snug">{t}</h3><p className="mt-1 text-sm text-muted-foreground">{d}</p></>;
          return "to" in r ? <Link key={t} to={r.to} className={`${card} block p-5`}>{inner}</Link> : <a key={t} href="#" className={`${card} block p-5`}>{inner}</a>;
        })}
      </div>
    </section>

    <section>
      <Head n={3} kicker="Actualités et agenda" title="Ce qui se passe dans la ville" sub="Chantiers, actualités et rendez-vous à venir." />
      <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
        <article className={`${card} overflow-hidden`}>
          <div className="relative"><img src={parc} alt="Espace vert aménagé dans les collines de Yaoundé" loading="lazy" className="aspect-[16/9] w-full object-cover" />
            <span className="absolute left-3 top-3 bg-accent-red px-2 py-1 text-xs font-bold text-brand-foreground">À la une</span></div>
          <div className="p-5">
            <p className="text-xs text-muted-foreground">1er décembre 2026 · Environnement</p>
            <h3 className="mt-2 text-2xl leading-tight">Espaces verts : préserver la nature au cœur de la ville aux sept collines</h3>
            <p className="mt-2 text-sm text-muted-foreground">La Communauté Urbaine poursuit l’aménagement de lieux de promenade et la protection des collines boisées.</p>
            <Actions />
          </div>
        </article>
        <aside className={`${card} p-5`}>
          <h3 className="flex items-center gap-2 text-xl"><CalendarDays className="h-5 w-5 text-accent-red" />Agenda</h3>
          <ul className="mt-4 space-y-4">
            {AGENDA.map((a) => <li key={a.t} className="flex gap-3">
              <span className="w-12 shrink-0 overflow-hidden rounded text-center shadow-sm"><span className="block bg-accent-red text-[10px] font-bold text-brand-foreground">{a.m}</span><span className="block bg-card font-display text-lg font-black">{a.d}</span></span>
              <span><span className="block text-sm font-bold leading-snug text-accent-blue">{a.t}</span><span className="text-xs text-muted-foreground">{a.p}</span></span>
            </li>)}
          </ul>
          <a href="#" className="mt-5 flex items-center justify-between bg-surface px-3 py-2 text-sm font-bold">Voir tout l’agenda <ArrowRight className="h-4 w-4" /></a>
        </aside>
      </div>
      <h3 className="mt-10 text-lg font-bold">Dernières actualités</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {NEWS.map((n) => <article key={n.t} className={`${card} overflow-hidden`}>
          <img src={n.img} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <div className="p-4">
            <p className="text-xs"><span className="mr-2 rounded bg-surface px-2 py-0.5 font-bold">{n.tag}</span><span className="text-muted-foreground">{n.date}</span></p>
            <h4 className="mt-2 font-display text-base font-bold leading-snug">{n.t}</h4>
            <Actions />
          </div>
        </article>)}
      </div>
    </section>

    <section className="flex flex-col gap-5 bg-brand p-8 text-brand-foreground sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-2xl">Un avis, une idée, un problème à signaler ?</h2>
        <p className="mt-2 max-w-[60ch] text-sm text-brand-foreground/85">Écrivez directement à la Communauté Urbaine de Yaoundé : chaque message est lu et transmis au service concerné.</p>
      </div>
      <Link to="/geoportail" className="shrink-0 bg-accent-red px-5 py-3 font-display text-sm font-bold">Signaler sur la carte</Link>
    </section>
  </div>;
}

function Actions() {
  return <div className="mt-3 flex gap-2 text-xs">
    <button className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1"><Heart className="h-3 w-3" />J’aime</button>
    <button className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1"><Share2 className="h-3 w-3" />Partager</button>
  </div>;
}
