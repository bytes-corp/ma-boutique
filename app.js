/* Moteur de la boutique - NE PAS MODIFIER */
const CLE = "panier_boutique";
const fmt = n => n.toLocaleString("fr-FR") + " " + BOUTIQUE.devise;
function lirePanier(){ try { return JSON.parse(localStorage.getItem(CLE)) || []; } catch(e){ return []; } }
function ecrirePanier(p){ try { localStorage.setItem(CLE, JSON.stringify(p)); } catch(e){} majCompteur(); }
function majCompteur(){ const n = lirePanier().reduce((s,l)=>s+l.qte,0); document.querySelectorAll(".compteur").forEach(e=>e.textContent=n); }
function ajouter(id){ const p = lirePanier(); const l = p.find(x=>x.id===id); if(l) l.qte++; else p.push({id, qte:1}); ecrirePanier(p); toast("Ajouté au panier ✓"); }
function changer(id, d){ let p = lirePanier(); const l = p.find(x=>x.id===id); if(!l) return; l.qte += d; if(l.qte<=0) p = p.filter(x=>x.id!==id); ecrirePanier(p); afficherPanier(); }
function vider(){ ecrirePanier([]); afficherPanier(); }
function toast(t){ let e=document.getElementById("toast"); if(!e){e=document.createElement("div");e.id="toast";document.body.appendChild(e);} e.textContent=t; e.classList.add("show"); setTimeout(()=>e.classList.remove("show"),1500); }
function visuel(p){ const ini = p.nom.charAt(0); return `<div class="visuel"><span>${ini}</span><img src="images/${p.image}" alt="${p.nom}" loading="lazy" decoding="async" onerror="this.remove()"></div>`; }
function carte(p){ return `<article class="carte">${visuel(p)}<div class="infos"><h3>${p.nom}</h3><p>${p.description}</p><div class="bas"><strong>${fmt(p.prix)}</strong><button onclick="ajouter(${p.id})">Ajouter au panier</button></div></div></article>`; }
function afficherProduits(sel, max){ const z=document.querySelector(sel); if(!z) return; z.innerHTML = PRODUITS.slice(0, max||PRODUITS.length).map(carte).join(""); }
function afficherPanier(){
  const z=document.getElementById("panier"); if(!z) return;
  const p=lirePanier(); if(!p.length){ z.innerHTML=`<p class="vide">Votre panier est vide. <a href="produits.html">Voir les produits</a></p>`; return; }
  let total=0; const lignes=p.map(l=>{ const pr=PRODUITS.find(x=>x.id===l.id); if(!pr) return ""; const st=pr.prix*l.qte; total+=st;
    return `<tr><td>${pr.nom}</td><td>${fmt(pr.prix)}</td><td class="qte"><button onclick="changer(${pr.id},-1)">−</button>${l.qte}<button onclick="changer(${pr.id},1)">+</button></td><td>${fmt(st)}</td></tr>`; }).join("");
  z.innerHTML=`<table><thead><tr><th>Produit</th><th>Prix</th><th>Qté</th><th>Sous-total</th></tr></thead><tbody>${lignes}</tbody><tfoot><tr><td colspan="3">Total</td><td>${fmt(total)}</td></tr></tfoot></table>
  <form id="client" onsubmit="commander(event)"><h3>Vos coordonnées</h3>
  <input id="cNom" placeholder="Votre nom complet" required><input id="cTel" placeholder="Votre téléphone" required><input id="cAdr" placeholder="Quartier / adresse de livraison" required>
  <button type="submit" class="wa">Commander sur WhatsApp</button><button type="button" class="lien" onclick="vider()">Vider le panier</button></form>`;
}
function commander(e){
  e.preventDefault(); const p=lirePanier(); let total=0;
  let msg=`Bonjour ${BOUTIQUE.nom}, je souhaite commander :\n\n`;
  p.forEach(l=>{ const pr=PRODUITS.find(x=>x.id===l.id); if(!pr) return; const st=pr.prix*l.qte; total+=st; msg+=`- ${pr.nom} x${l.qte} = ${fmt(st)}\n`; });
  msg+=`\nTOTAL : ${fmt(total)}\n\nNom : ${cNom.value}\nTéléphone : ${cTel.value}\nAdresse : ${cAdr.value}`;
  window.open(`https://wa.me/${BOUTIQUE.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
}
function remplir(){
  document.documentElement.style.setProperty("--c", BOUTIQUE.couleur);
  document.querySelectorAll("[data-b]").forEach(e=>{ e.textContent = BOUTIQUE[e.dataset.b]; });
  document.querySelectorAll(".wa-lien").forEach(a=>a.href=`https://wa.me/${BOUTIQUE.whatsapp}`);
  document.title = BOUTIQUE.nom + " - " + document.title;
  majCompteur(); afficherProduits("#vedette",3); afficherProduits("#catalogue"); afficherPanier();
}
document.addEventListener("DOMContentLoaded", remplir);

/* Bouton WhatsApp flottant, présent sur toutes les pages */
document.addEventListener("DOMContentLoaded", () => {
  const a = document.createElement("a");
  a.className = "wa-flottant"; a.target = "_blank"; a.rel = "noopener";
  a.href = "https://wa.me/" + BOUTIQUE.whatsapp + "?text=" + encodeURIComponent("Bonjour " + BOUTIQUE.nom + ", j'ai une question.");
  a.setAttribute("aria-label", "Nous écrire sur WhatsApp"); a.title = "Nous écrire sur WhatsApp";
  a.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.9-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.8-3.8-1.8-5.9C5 9.8 9.9 5 16 5s11 4.8 11 10.8-4.9 10.6-11 10.6zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.7 5.8 5.1 2.9 1.1 3.4.9 4 .9.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z"/></svg>';
  document.body.appendChild(a);
});

/* Cache hors-ligne (voir sw.js) */
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
