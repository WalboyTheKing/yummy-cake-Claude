# YUMMY CAKE — Site web immersif

La douceur qui fait voyager vos papilles ! ❤️
Pâtisserie artisanale — Parakou, quartier Banikanni, Bénin — Responsable : Amidath.

Technologies : React · TypeScript · Vite · Tailwind CSS · Framer Motion · GSAP + ScrollTrigger.

## Lancer le site (sur un ordinateur)
1. Installer Node.js (version 20 ou plus) : https://nodejs.org
2. Dans ce dossier : `npm install`
3. Pour voir le site : `npm run dev` (puis ouvrir l'adresse affichée)
4. Pour le mettre en ligne : `npm run build` → envoyez le contenu du dossier **dist/** chez votre hébergeur
   (Netlify, Vercel, Cloudflare Pages… : glisser-déposer le dossier `dist`).

## Modifier le contenu (sans toucher au design)
| Je veux changer… | Fichier |
|---|---|
| Téléphone, WhatsApp, localisation | `src/data/site.ts` |
| Ajouter/modifier une création, un prix, une photo | `src/data/products.ts` |
| Photos de la galerie | `src/data/gallery.ts` |
| Ajouter de vrais avis clients | `src/data/testimonials.ts` |

### Remplacer les illustrations par les vraies photos d'Amidath
1. Mettez la photo (de préférence en **WebP**, ~1200 px de large) dans `public/photos/`.
2. Dans `products.ts` (ou `gallery.ts`) ajoutez `photo: "/photos/nom-du-fichier.webp"`.
   Dans `gallery.ts`, ajoutez aussi `real: true` : le bandeau « Illustration » disparaît.
3. Prix : `price: "5 000 FCFA"`. Sans prix, le site affiche « Prix sur demande ».

Aucun prix, horaire, adresse précise ni avis n'a été inventé.

## Avant la mise en ligne
- Dans `index.html`, remplacez `/og-image.png` par l'adresse complète une fois le domaine connu
  (ex. `https://mon-domaine.com/og-image.png`) pour l'aperçu sur WhatsApp/Facebook.
- Ajoutez un `sitemap.xml` et son adresse dans `public/robots.txt`.

## Fonctionnement
- Boutons « Commander », formulaire de personnalisation et formulaire de contact : ouvrent WhatsApp
  (wa.me/2290196614439) avec un message pré-rempli. L'image d'inspiration doit être jointe à la main dans WhatsApp.
- Animations : réduites sur mobile, désactivées si l'appareil demande « réduire les animations ».
- Cliquez (ou touchez) le gâteau de l'accueil : les décorations se dispersent puis se regroupent.
