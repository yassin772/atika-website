// ============================================================
// CONFIGURATION RAPIDE — modifiez ces valeurs pour personnaliser
// ============================================================

export const siteConfig = {
  name: 'ATIKA',
  slogan: 'La noblesse de notre cœur est notre espoir 💚',
  tagline: 'Solidarité • Humanité • Espoir',
  description: "ATIKA est une association solidaire qui agit pour les plus vulnérables à travers des maraudes, des collectes de vêtements et des actions de proximité.",

  // Contact
  email: 'association.atika@outlook.fr',
  phone: '+33 X XX XX XX XX', // placeholder
  address: 'Région parisienne, France', // placeholder

  // Réseaux sociaux
  instagram: 'https://www.instagram.com/asso.atika',
  facebook: '', // placeholder
  tiktok: '', // placeholder

  // Dons
  helloasso: 'https://www.helloasso.com/associations/atika/adhesions', // ← remplacez par votre vrai lien
  adhesion: 'https://www.helloasso.com/associations/atika/adhesions', // ← remplacez par votre vrai lien

  // Stats (modifiables)
  stats: [
    { value: '120+', label: 'Maraudes réalisées' },
    { value: '3 200+', label: 'Repas distribués' },
    { value: '8 000+', label: 'Vêtements collectés' },
    { value: '150+', label: 'Bénévoles engagés' },
  ],
}

export const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/association', label: 'L\'association' },
  { href: '/actions', label: 'Nos actions' },
  { href: '/actualites', label: 'Actualités' },
  { href: '/benevole', label: 'Bénévolat' },
  { href: '/don', label: 'Faire un don' },
  { href: '/contact', label: 'Contact' },
]

export const actions = [
  {
    slug: 'maraude',
    title: 'Maraude',
    subtitle: 'Aller à la rencontre des plus fragiles',
    description: "Nos maraudes permettent d'aller directement à la rencontre des personnes sans-abri ou en grande précarité. Nous distribuons repas chauds, boissons, vêtements et offrons un moment d'échange humain essentiel.",
    frequency: 'Chaque semaine, le samedi soir',
    needs: ['Bénévoles disponibles le soir', 'Repas préparés', 'Vêtements chauds', 'Produits d\'hygiène'],
    howToHelp: "Rejoignez-nous lors de nos prochaines maraudes, préparez des repas chez vous, ou faites un don pour financer les achats alimentaires.",
    color: 'green' as const,
    emoji: '🌙',
  },
  {
    slug: 'collecte',
    title: 'Collecte de vêtements',
    subtitle: 'Donner une seconde vie aux vêtements',
    description: "Nous organisons des collectes régulières de vêtements, chaussures et accessoires en bon état pour les redistribuer aux personnes dans le besoin lors de nos maraudes et distributions.",
    frequency: 'Points de collecte permanents + opérations ponctuelles',
    needs: ['Vêtements toutes tailles', 'Chaussures', 'Couvertures', 'Produits d\'hygiène'],
    howToHelp: "Déposez vos vêtements propres dans nos points de collecte, ou organisez une collecte dans votre école, entreprise ou immeuble.",
    color: 'cream' as const,
    emoji: '👕',
  },
  {
    slug: 'cagnotte',
    title: 'Cagnotte & Dons',
    subtitle: 'Financer nos actions ensemble',
    description: "Vos dons financent directement l'achat de nourriture, de produits d'hygiène, de vêtements et le matériel nécessaire à nos actions. Chaque euro compte et se transforme en aide concrète.",
    frequency: 'Campagnes régulières sur HelloAsso',
    needs: ['Dons financiers', 'Partage sur les réseaux', 'Parrainage d\'entreprises'],
    howToHelp: "Faites un don sur HelloAsso, partagez notre cagnotte autour de vous, ou proposez à votre entreprise de soutenir ATIKA.",
    color: 'dark' as const,
    emoji: '💚',
  },
]

export const actualites = [
  {
    slug: 'maraude-hiver-2024',
    title: 'Grande maraude hivernale : 80 repas distribués',
    date: '15 janvier 2025',
    category: 'Maraude',
    excerpt: 'Par une nuit froide de janvier, notre équipe de 15 bénévoles a parcouru les rues pour distribuer 80 repas chauds et des kits d\'hygiène.',
    image: '/atika/actions/maraude.jpg',
  },
  {
    slug: 'collecte-noel-2024',
    title: 'Collecte de Noël : 500 vêtements récoltés !',
    date: '28 décembre 2024',
    category: 'Collecte',
    excerpt: 'Grâce à votre générosité, nous avons collecté plus de 500 pièces de vêtements pendant les fêtes. Un énorme merci à tous les donateurs.',
    image: '/atika/actions/collecte.jpg',
  },
  {
    slug: 'bilan-2024',
    title: 'Bilan 2024 : une année riche en solidarité',
    date: '5 janvier 2025',
    category: 'Association',
    excerpt: 'Retour sur une année 2024 intense : 120 maraudes, 3200 repas, 8000 vêtements. Merci à tous ceux qui nous ont fait confiance.',
    image: '/atika/hero.jpg',
  },
]
