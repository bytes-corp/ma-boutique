/* =====================================================
   FICHIER A MODIFIER : TOUTE VOTRE BOUTIQUE EST ICI
   Ne touchez qu'au texte entre guillemets "..." et aux nombres.
   ===================================================== */

const BOUTIQUE = {
  nom: "Ma Boutique",
  slogan: "Des produits de qualité, livrés chez vous à Douala",
  // Numéro WhatsApp : indicatif pays + numéro, SANS +, SANS espaces, SANS 00
  whatsapp: "237651308999",
  devise: "FCFA",
  telephone: "+237 6 51 30 89 99",
  email: "contact@maboutique.cm",
  adresse: "Bonapriso, Douala, Cameroun",
  horaires: "Lundi - Samedi : 8h - 19h",
  couleur: "#0f766e"   // couleur principale (code couleur)
};

/* LISTE DES PRODUITS (6 à 10)
   image : nom exact du fichier placé dans le dossier "images"
   Si l'image n'existe pas encore, un cadre coloré s'affiche à la place. */
const PRODUITS = [
  { id: 1,  nom: "T-shirt logo",        prix: 5000,  image: "produit1.jpg",  description: "T-shirt 100% coton, tailles S à XL." },
  { id: 2,  nom: "Casquette brodée",    prix: 4000,  image: "produit2.jpg",  description: "Casquette réglable, broderie du logo." },
  { id: 3,  nom: "Mug personnalisé",    prix: 3500,  image: "produit3.jpg",  description: "Mug en céramique 33 cl." },
  { id: 4,  nom: "Sac tote bag",        prix: 3000,  image: "produit4.jpg",  description: "Sac en toile résistante." },
  { id: 5,  nom: "Stylo métal",         prix: 1500,  image: "produit5.jpg",  description: "Stylo à bille gravé." },
  { id: 6,  nom: "Carnet A5",           prix: 2500,  image: "produit6.jpg",  description: "Carnet 100 pages, couverture rigide." }
];
