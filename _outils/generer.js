/* Ma Boutique - générateur des pages HTML.
   Après chaque modification de config.js (produits, prix, numéro...) ou ajout de photos dans images/, lancez :
       node _outils/generer.js
   Les pages sont alors écrites en HTML complet : elles s'affichent sur tous les navigateurs,
   même sans JavaScript (Opera Mini, vieux téléphones). Le JavaScript ajoute ensuite le panier. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const R = path.resolve(__dirname, "..");
const V = Date.now().toString(36);

const el = () => ({ dataset: {}, style: { setProperty() {} }, classList: { add() {}, remove() {} }, appendChild() {}, hasAttribute: () => true });
const ctx = { console, setTimeout, addEventListener() {}, navigator: {},
  document: { title: "", documentElement: { className: "", style: { setProperty() {} } }, body: el(), querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, getElementById: () => null, createElement: el } };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(R, "config.js"), "utf8") + "\n" + fs.readFileSync(path.join(R, "app.js"), "utf8"), ctx);
const run = c => vm.runInContext(c, ctx);
const B = run("BOUTIQUE"), PRODUITS = run("PRODUITS");
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const wa = t => "https://wa.me/" + B.whatsapp + (t ? "?text=" + encodeURIComponent(t) : "");

// photo affichée seulement si le fichier existe vraiment dans images/ (sinon : lettre sur fond de couleur)
ctx.__photos = fs.existsSync(path.join(R, "images")) ? fs.readdirSync(path.join(R, "images")) : [];
run("visuel = function(p){ const ok = __photos.indexOf(p.image) >= 0; return '<div class=\"visuel\"><span>' + p.nom.charAt(0) + '</span>' + (ok ? '<img src=\"images/' + p.image + '\" alt=\"' + p.nom + '\" loading=\"lazy\" decoding=\"async\">' : '') + '</div>'; }");
const cartes = n => PRODUITS.slice(0, n || PRODUITS.length).map(p => run("carte")(p)).join("");

const ICONE_WA = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 9.8 9.9 5 16 5s11 4.8 11 10.8-4.9 10.6-11 10.6zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.7 5.8 5.1 2.9 1.1 3.4.9 4 .9.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z"/></svg>';

const nav = actif => '<header><nav><a class="logo" href="index.html">' + esc(B.nom) + '</a><ul>' +
  [["index.html", "Accueil"], ["produits.html", "Produits"], ["panier.html", "Panier"], ["contact.html", "Contact"]].map(([h, t]) =>
    '<li><a href="' + h + '"' + (h === actif ? ' class="actif"' : "") + ">" + t + (t === "Panier" ? ' <span class="compteur avec-js">0</span>' : "") + "</a></li>").join("") + "</ul></nav></header>";

const pages = [
  { f: "index.html", titre: "Accueil", corps: `<section class="hero"><h1>Bienvenue chez ${esc(B.nom)}</h1><p>${esc(B.slogan)}</p><a class="btn" href="produits.html">Découvrir nos produits</a></section>
<h2>Nos produits vedettes</h2><div class="grille" id="vedette">${cartes(3)}</div>
<section class="atouts"><div><h3>Livraison rapide</h3><p>Livraison à domicile en 24 à 48 h.</p></div><div><h3>Commande WhatsApp</h3><p>Commandez en un clic, on vous répond vite.</p></div><div><h3>Paiement à la livraison</h3><p>Mobile Money ou espèces.</p></div></section>` },
  { f: "produits.html", titre: "Produits", corps: `<h2>Tous nos produits</h2><div class="grille" id="catalogue">${cartes()}</div>` },
  { f: "panier.html", titre: "Panier", corps: `<h2>Mon panier</h2><div id="panier"><div class="vide"><p>Choisissez vos produits, puis commandez directement sur WhatsApp. Nous vous répondons rapidement.</p><p><a class="btn wa" href="${esc(wa("Bonjour " + B.nom + ", je souhaite passer une commande."))}" target="_blank" rel="noopener">Commander sur WhatsApp</a> <a href="produits.html">Voir les produits</a></p></div></div>` },
  { f: "contact.html", titre: "Contact", corps: `<h2>Contactez-nous</h2><div class="contact"><div class="bloc"><h3>Nos coordonnées</h3>
<p><strong>Téléphone :</strong> ${esc(B.telephone)}</p><p><strong>Email :</strong> ${esc(B.email)}</p>
<p><strong>Adresse :</strong> ${esc(B.adresse)}</p><p><strong>Horaires :</strong> ${esc(B.horaires)}</p>
<p><a class="btn wa" href="${esc(wa())}" target="_blank" rel="noopener">Écrire sur WhatsApp</a></p></div>
<form class="avec-js" onsubmit="event.preventDefault();window.open('https://wa.me/'+BOUTIQUE.whatsapp+'?text='+encodeURIComponent('Bonjour, je suis '+n.value+'. '+m.value),'_blank')">
<h3>Envoyer un message</h3><input id="n" placeholder="Votre nom" required><textarea id="m" rows="5" placeholder="Votre message" required></textarea><button type="submit">Envoyer via WhatsApp</button></form></div>` }
];

for (const p of pages) {
  const html = `<!DOCTYPE html>
<html lang="fr" class="no-js"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="${esc(B.couleur)}">
<title>${esc(B.nom + " - " + p.titre)}</title><meta name="description" content="${esc(B.slogan)}">
<link rel="stylesheet" href="style.css?v=${V}"><style>:root{--c:${esc(B.couleur)}}</style></head><body data-pre>
${nav(p.f)}
<main>
${p.corps}
</main>
<footer>© 2026 ${esc(B.nom)} · ${esc(B.adresse)}</footer>
<a class="wa-flottant" href="${esc(wa("Bonjour " + B.nom + ", j'ai une question."))}" target="_blank" rel="noopener" aria-label="Nous écrire sur WhatsApp" title="Nous écrire sur WhatsApp">${ICONE_WA}</a>
<script src="config.js?v=${V}"></script><script src="app.js?v=${V}"></script></body></html>
`;
  fs.writeFileSync(path.join(R, p.f), html);
  console.log("écrit", p.f, Math.round(html.length / 1024) + " Ko");
}
const sw = path.join(R, "sw.js");
fs.writeFileSync(sw, fs.readFileSync(sw, "utf8").replace(/\?v=[\w]+/g, "?v=" + V).replace(/const VERSION = "([\w-]+?)-v[\w]+"/, `const VERSION = "$1-v${V}"`));
console.log("version", V);
