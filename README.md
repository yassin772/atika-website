# ATIKA — Site web associatif

Site vitrine Next.js pour l'association ATIKA (Solidarité · Humanité · Espoir).

## 🚀 Démarrage rapide

```bash
npm install
npm run dev      # Développement → http://localhost:3000
npm run build    # Build production
npm start        # Serveur production
```

## 🛠 Stack technique

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** — design system intégré
- **Lucide React** — icônes line-art
- Polices Google : Cormorant Garamond + Poppins

## 🎨 Personnalisation rapide

### 1. Textes, email, liens — `src/lib/config.ts`

C'est **le seul fichier à modifier** pour 90% des personnalisations :

```ts
export const siteConfig = {
  email: 'association.atika@outlook.fr',    // ← votre email
  helloasso: 'https://www.helloasso.com/...', // ← votre vrai lien HelloAsso
  adhesion: 'https://www.helloasso.com/...', // ← votre lien adhésion
  instagram: 'https://www.instagram.com/asso.atika', // ← votre Instagram
  stats: [/* modifiez les chiffres ici */],
}
```

### 2. Couleurs — `tailwind.config.ts`

```ts
colors: {
  atika: {
    green: '#509070',   // vert principal
    accent: '#50A070',  // vert hover/boutons
    dark: '#121417',    // fond sombre
    cream: '#F3F1EA',   // fond clair
  }
}
```

### 3. Actualités — `src/lib/config.ts` → tableau `actualites`

Ajoutez des articles en modifiant le tableau :
```ts
export const actualites = [
  {
    slug: 'mon-article',
    title: 'Mon titre',
    date: '1er mars 2025',
    category: 'Maraude',
    excerpt: 'Résumé...',
  },
]
```

### 4. Logo & images — `public/atika/`

- `public/atika/logo.svg` → remplacez par votre vrai logo
- `public/atika/actions/maraude.svg` → illustrations line-art
- `public/atika/actions/collecte.svg`
- `public/atika/actions/cagnotte.svg`

### 5. Formulaires → emails réels

Le fichier `src/app/api/contact/route.ts` reçoit les soumissions.
Pour envoyer de vrais emails, intégrez [Resend](https://resend.com) ou [Nodemailer] :

```ts
// Exemple avec Resend (npm install resend)
import { Resend } from 'resend'
const resend = new Resend(process.env.RESEND_API_KEY)
await resend.emails.send({
  from: 'noreply@atika-asso.fr',
  to: 'association.atika@outlook.fr',
  subject: 'Nouveau message',
  text: JSON.stringify(body),
})
```

### 6. Mentions légales — remplissez les `[à compléter]`

Dans `src/app/mentions-legales/page.tsx` : adresse, SIRET/RNA.

## 📁 Structure des fichiers

```
src/
├── app/
│   ├── page.tsx              # Accueil
│   ├── association/page.tsx  # L'association
│   ├── actions/
│   │   ├── page.tsx          # Liste des actions
│   │   └── [slug]/page.tsx   # Détail action
│   ├── actualites/page.tsx   # Blog/actualités
│   ├── benevole/page.tsx     # Formulaire bénévolat
│   ├── don/page.tsx          # Don + HelloAsso
│   ├── contact/page.tsx      # Contact + formulaire
│   ├── api/contact/route.ts  # API formulaire
│   └── layout.tsx            # Layout global (Header + Footer)
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       └── Section.tsx
└── lib/
    ├── config.ts  ← FICHIER PRINCIPAL À MODIFIER
    └── utils.ts
```

## 🚀 Déploiement

### Vercel (recommandé)
```bash
npm i -g vercel
vercel
```

### Variables d'environnement (si vous utilisez Resend)
```
RESEND_API_KEY=re_...
```

## ♿ Accessibilité

- Skip link "Aller au contenu principal"
- Labels sur tous les champs de formulaire
- `aria-label` sur les éléments iconiques
- Focus states visibles sur tous les éléments interactifs
- Contrastes WCAG AA respectés

---

💚 Fait avec amour pour l'association ATIKA
