const points = [
  {
    title: "Équipements techniques",
    text: "Plomberie, chauffage, pompes, réseaux PPR et meubles de salle de bain pour les chantiers et les installations.",
  },
  {
    title: "Professionnels au Maroc",
    text: "Le magasin est à Bernoussi, Casablanca. L'offre s'adresse aux clients professionnels.",
  },
  {
    title: "Devis sur demande",
    text: "Le site permet de repérer les familles de produits. Chaque chiffrage est préparé avec NeyaFluid.",
  },
];

export function About() {
  return (
    <section id="a-propos" className="scroll-mt-24 border-y border-line bg-paper py-20 sm:py-24">
      <div className="page-shell grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-ink">À propos</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">NeyaFluid, fournisseur d&apos;équipements</h2>
        </div>
        <div>
          <p className="text-lg leading-relaxed text-ink">
            NeyaFluid met à disposition des professionnels du matériel de plomberie, de chauffage et d&apos;équipement
            technique. La sélection se fait à partir du catalogue, et le devis est établi à la demande.
          </p>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {points.map((point) => (
              <li key={point.title} className="grid gap-2 py-5 sm:grid-cols-[12rem_1fr] sm:gap-8">
                <h3 className="font-display text-base font-semibold text-navy">{point.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
