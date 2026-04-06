"use client";

import { useMemo, useState } from "react";

export default function FootboxSite() {
  const [selectedMatch, setSelectedMatch] = useState("Argentine vs France");
  const [selectedRating, setSelectedRating] = useState(5);
  const [isJoinOpen, setIsJoinOpen] = useState(false);

  const features = [
    {
      title: "Noter le football",
      text: "Matchs, joueurs, coachs, clubs, compétitions et stades avec un système simple sur 5 étoiles.",
    },
    {
      title: "Créer ton profil",
      text: "Chaque fan construit son identité football avec ses notes, ses avis et ses classements personnels.",
    },
    {
      title: "Classements globaux",
      text: "Découvre les meilleurs matchs, les joueurs les plus aimés et les compétitions les plus mythiques.",
    },
    {
      title: "Tier lists",
      text: "Crée tes propres tiers lists et partage ta vision du football avec la communauté.",
    },
  ];

  const topMatches = [
    { title: "Argentine vs France", subtitle: "Finale Coupe du Monde 2022", rating: "4.9/5" },
    { title: "Liverpool vs AC Milan", subtitle: "Finale Ligue des Champions 2005", rating: "4.8/5" },
    { title: "France vs Brésil", subtitle: "Finale Coupe du Monde 1998", rating: "4.7/5" },
  ];

  const topPlayers = [
    { name: "Lionel Messi", role: "Attaquant", rating: "4.9/5" },
    { name: "Zinedine Zidane", role: "Milieu", rating: "4.8/5" },
    { name: "Cristiano Ronaldo", role: "Attaquant", rating: "4.8/5" },
  ];

  const ratingLabel = useMemo(() => {
    if (selectedRating === 5) return "Match légendaire";
    if (selectedRating === 4) return "Très grand match";
    if (selectedRating === 3) return "Bon match";
    if (selectedRating === 2) return "Décevant";
    return "À oublier";
  }, [selectedRating]);

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#07110b] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/50 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.35em] text-green-400">Footbox</div>
            <div className="text-sm text-white/60">La mémoire collective du football</div>
          </div>
          <nav className="hidden gap-6 text-sm text-white/80 md:flex">
            <button onClick={() => scrollToId("concept")} className="hover:text-green-400">Concept</button>
            <button onClick={() => scrollToId("features")} className="hover:text-green-400">Fonctionnalités</button>
            <button onClick={() => scrollToId("demo")} className="hover:text-green-400">Démo</button>
            <button onClick={() => scrollToId("classements")} className="hover:text-green-400">Classements</button>
            <button onClick={() => scrollToId("profil")} className="hover:text-green-400">Profil</button>
          </nav>
          <button
            onClick={() => setIsJoinOpen(true)}
            className="rounded-xl bg-green-500 px-4 py-2 text-sm font-semibold text-black shadow-lg shadow-green-500/20"
          >
            Rejoindre Footbox
          </button>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.22),_transparent_45%)]" />
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
          <div className="relative z-10">
            <div className="mb-4 inline-flex rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-300">
              Le Letterboxd du football
            </div>
            <h1 className="max-w-2xl text-5xl font-black leading-tight md:text-6xl">
              Note, classe et partage tout ce qui fait l’histoire du football.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/70">
              Footbox permet aux fans de créer leur mémoire footballistique : matchs préférés, joueurs légendaires, compétitions cultes, tier lists, commentaires et notes en direct.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => scrollToId("demo")}
                className="rounded-2xl bg-green-500 px-6 py-3 font-semibold text-black shadow-xl shadow-green-500/20"
              >
                Découvrir la V1
              </button>
              <button
                onClick={() => scrollToId("concept")}
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white"
              >
                Voir le concept
              </button>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-black text-green-400">5★</div>
                <div className="mt-1 text-sm text-white/60">Système de notes</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-black text-green-400">Top</div>
                <div className="mt-1 text-sm text-white/60">Classements globaux</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-2xl font-black text-green-400">Live</div>
                <div className="mt-1 text-sm text-white/60">Notes en direct</div>
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <div className="mx-auto max-w-md rounded-[32px] border border-white/10 bg-black/60 p-4 shadow-2xl">
              <div className="rounded-[28px] border border-white/10 bg-[#0d1711] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.25em] text-green-400">Profil</div>
                    <div className="mt-1 text-2xl font-bold">@footfan93</div>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500/15 text-xl font-black text-green-400">
                    F
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-white/5 p-3 text-center">
                    <div className="text-xl font-black text-green-400">126</div>
                    <div className="text-xs text-white/60">Notes</div>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-3 text-center">
                    <div className="text-xl font-black text-green-400">18</div>
                    <div className="text-xs text-white/60">Lists</div>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-3 text-center">
                    <div className="text-xl font-black text-green-400">4.7</div>
                    <div className="text-xs text-white/60">Moyenne</div>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl bg-white/5 p-4">
                  <div className="text-sm font-semibold text-white">Dernière note</div>
                  <div className="mt-2 text-lg font-bold">Argentine vs France</div>
                  <div className="text-sm text-white/60">Finale Coupe du Monde 2022</div>
                  <div className="mt-3 text-2xl text-green-400">★★★★★</div>
                  <p className="mt-2 text-sm text-white/70">Le plus grand match de Coupe du Monde que j’ai vu.</p>
                </div>

                <div className="mt-4 rounded-2xl bg-green-500 p-4 text-black">
                  <div className="text-sm font-semibold">Top joueur all time</div>
                  <div className="mt-1 text-xl font-black">Lionel Messi</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="concept" className="mx-auto max-w-7xl px-6 py-8 md:py-16">
        <div className="rounded-[32px] border border-white/10 bg-black/30 p-8 md:p-10">
          <div className="max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">Concept</div>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">Une plateforme sociale pensée pour les fans de football.</h2>
            <p className="mt-4 text-lg text-white/70">
              Footbox transforme le football en mémoire vivante. Chaque utilisateur peut noter, commenter, classer et comparer sa vision du jeu avec celle de la communauté.
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-8 md:py-16">
        <div className="mb-8">
          <div className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">Fonctionnalités</div>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">La V1 de Footbox</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-[28px] border border-white/10 bg-black/35 p-6 shadow-lg">
              <div className="mb-4 h-12 w-12 rounded-2xl bg-green-500/15" />
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mt-3 text-white/65">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="demo" className="mx-auto max-w-7xl px-6 py-8 md:py-16">
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[30px] border border-white/10 bg-black/35 p-6">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">Démo interactive</div>
            <h2 className="mt-3 text-3xl font-black">Teste Footbox maintenant</h2>
            <p className="mt-3 max-w-2xl text-white/70">
              Ici, les boutons marchent vraiment dans la maquette : choisis un match, mets une note et vois le résultat s’afficher.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {topMatches.map((item) => (
                <button
                  key={item.title}
                  onClick={() => setSelectedMatch(item.title)}
                  className={`rounded-2xl px-4 py-3 text-left transition ${selectedMatch === item.title ? "bg-green-500 text-black" : "border border-white/10 bg-white/5 text-white"}`}
                >
                  <div className="font-semibold">{item.title}</div>
                  <div className={`text-sm ${selectedMatch === item.title ? "text-black/70" : "text-white/55"}`}>{item.subtitle}</div>
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-3xl border border-white/10 bg-[#0b1510] p-5">
              <div className="text-sm text-white/55">Match sélectionné</div>
              <div className="mt-2 text-2xl font-bold">{selectedMatch}</div>

              <div className="mt-5 flex flex-wrap gap-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setSelectedRating(star)}
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl transition ${selectedRating >= star ? "bg-green-500 text-black" : "border border-white/10 bg-black/40 text-white/65"}`}
                  >
                    ★
                  </button>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-white/5 p-4">
                <div>
                  <div className="text-sm text-white/55">Ta note</div>
                  <div className="mt-1 text-3xl font-black text-green-400">{selectedRating}/5</div>
                </div>
                <div className="rounded-xl bg-green-500/15 px-4 py-2 text-sm font-semibold text-green-300">
                  {ratingLabel}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[30px] border border-white/10 bg-black/35 p-6">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">Aperçu profil</div>
            <h3 className="mt-3 text-2xl font-black">Ton identité foot</h3>
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl bg-white/5 p-4">
                <div className="text-sm text-white/55">Match favori actuel</div>
                <div className="mt-1 font-bold">{selectedMatch}</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <div className="text-sm text-white/55">Note choisie</div>
                <div className="mt-1 font-bold text-green-400">{selectedRating} étoile(s)</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <div className="text-sm text-white/55">Vision du football</div>
                <div className="mt-1 font-bold">Subjectif, social, mémorable</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="classements" className="mx-auto grid max-w-7xl gap-6 px-6 py-8 md:grid-cols-2 md:py-16">
        <div className="rounded-[30px] border border-white/10 bg-black/35 p-6">
          <div className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">Top matchs</div>
          <div className="mt-5 space-y-4">
            {topMatches.map((item, i) => (
              <div key={item.title} className="flex items-center justify-between rounded-2xl bg-white/5 p-4">
                <div>
                  <div className="text-xs text-white/40">#{i + 1}</div>
                  <div className="font-bold">{item.title}</div>
                  <div className="text-sm text-white/60">{item.subtitle}</div>
                </div>
                <div className="rounded-xl bg-green-500/15 px-3 py-2 font-bold text-green-400">{item.rating}</div>
              </div>
            ))}
          </div>
        </div>

        <div id="profil" className="rounded-[30px] border border-white/10 bg-black/35 p-6">
          <div className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">Top joueurs</div>
          <div className="mt-5 space-y-4">
            {topPlayers.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between rounded-2xl bg-white/5 p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500/15 font-black text-green-400">
                    {item.name[0]}
                  </div>
                  <div>
                    <div className="text-xs text-white/40">#{i + 1}</div>
                    <div className="font-bold">{item.name}</div>
                    <div className="text-sm text-white/60">{item.role}</div>
                  </div>
                </div>
                <div className="rounded-xl bg-green-500/15 px-3 py-2 font-bold text-green-400">{item.rating}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 md:py-16">
        <div className="rounded-[36px] border border-green-500/20 bg-gradient-to-r from-green-500/15 to-black p-8 md:flex md:items-center md:justify-between md:p-10">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-green-300">Lancement</div>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">Footbox est prêt à devenir le Letterboxd du football.</h2>
            <p className="mt-4 max-w-2xl text-white/70">
              Une base solide, un design premium, un concept viral et une communauté de fans qui n’attend qu’un endroit pour s’exprimer.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <button
              onClick={() => setIsJoinOpen(true)}
              className="rounded-2xl bg-green-500 px-6 py-3 font-semibold text-black shadow-xl shadow-green-500/20"
            >
              Lancer maintenant
            </button>
          </div>
        </div>
      </section>

      {isJoinOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[28px] border border-white/10 bg-[#0c1410] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.3em] text-green-400">Rejoindre</div>
                <h3 className="mt-2 text-2xl font-black">Footbox arrive</h3>
                <p className="mt-3 text-white/65">
                  Cette maquette est maintenant interactive. La prochaine étape, c’est de brancher une vraie base de données, une inscription et des pages dynamiques.
                </p>
              </div>
              <button
                onClick={() => setIsJoinOpen(false)}
                className="rounded-xl border border-white/10 px-3 py-2 text-white/70"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <input
                placeholder="Ton email"
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-white/35"
              />
              <button className="w-full rounded-2xl bg-green-500 px-4 py-3 font-semibold text-black">
                Être prévenu du lancement
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
