import { products } from './catalog.js';
import { readCart, totals, nextQuery } from './model.js';
const root = document.getElementById('checkout');
const id = location.pathname.split('/').pop().replace(/\.html$/, '');
const search = new URLSearchParams(location.search);
search.set('product', products.some(p => p.id === id) ? id : products[0].id);
const cart = readCart(search.toString());
const step = ['cart','delivery','payment','tracking'].includes(search.get('step')) ? search.get('step') : 'cart';
const amount = totals(cart);
// Couleur principale (contraste suffisant avec le blanc) et teinte claire par boisson.
const tones = {
  'iced-coffee': ['#8a5a33','#ecdcc8'],
  'sesame-coffee': ['#4f4640','#e3ddd5'],
  'raspberry-matcha': ['#b02e5c','#f3d9df'],
  'peach-tea': ['#b34a14','#fbdfc8'],
  'chocolate-mocha': ['#6b3426','#e8d5cc'],
  'caramel-latte': ['#8f5600','#f6e2bb']
};
document.documentElement.style.setProperty('--accent', tones[cart.product.id][0]);
document.documentElement.style.setProperty('--accent-soft', tones[cart.product.id][1]);
const money = cents => new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(cents/100);
const link = (stage, paid = false) => '/payment/' + cart.product.id + nextQuery(cart, paid) + '&step=' + stage;
const titles = {cart:'Votre pause, en panier.',delivery:'En route vers vous.',payment:'Une dernière étape.',tracking:'Votre pause arrive.'};
const steps = [['cart','Panier'],['delivery','Livraison'],['payment','Paiement'],['tracking','Suivi']];
const summary = `<aside class="panel summary" aria-label="Récapitulatif"><div class="can-wrap"><img class="can" src="${cart.product.image}" alt="Canette ${cart.product.name}"></div><h2>${cart.product.name}</h2><span class="pill">Pack de 6 canettes</span><div class="price-row"><span>${cart.quantity} pack(s) × ${money(1800)}</span><span>${money(amount.subtotal)}</span></div><div class="price-row"><span>Livraison ${cart.delivery === 'express' ? 'express' : 'standard'}</span><span>${money(amount.shipping)}</span></div><div class="price-row total"><span>Total</span><span>${money(amount.total)}</span></div></aside>`;
let content = '';
if (step === 'cart') content = `<h2>Choisissez votre boisson</h2><span class="field-label" id="drink-label">Boisson</span><div class="drink-picker"><button type="button" id="drink" class="drink-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="drink-list" aria-labelledby="drink-label drink"><span class="dot"></span>${cart.product.name}<span class="chevron" aria-hidden="true"></span></button><ul id="drink-list" class="drink-list" role="listbox" aria-labelledby="drink-label" hidden>${products.map(p=>`<li role="option" tabindex="-1" data-id="${p.id}" aria-selected="${p.id === cart.product.id}" style="--tone:${tones[p.id][0]};--tint:${tones[p.id][1]}"><img src="${p.image}" alt="">${p.name}</li>`).join('')}</ul></div><label for="quantity">Nombre de packs</label><input id="quantity" type="number" min="0" max="12" value="${cart.quantity}"><p class="fine">Chaque pack contient 6 canettes. De 0 à 12 packs.</p>${cart.quantity ? `<a class="action wide" href="${link('delivery')}">Continuer vers la livraison →</a>` : '<p role="status" class="notice">Votre panier est vide. Ajoutez un pack pour continuer.</p>'}<a class="action secondary wide" href="/shop">Retour aux boissons</a>`;
if (step === 'delivery') content = cart.quantity ? `<h2>Votre livraison</h2><label for="address">Adresse de livraison</label><input id="address" value="12 rue des Nuages, 75001 Paris, France" readonly><label class="choice"><input type="radio" name="delivery" value="standard" ${cart.delivery === 'standard' ? 'checked' : ''}><span>Standard<small>Délai : 3 à 5 jours</small></span><b>${money(490)}</b></label><label class="choice"><input type="radio" name="delivery" value="express" ${cart.delivery === 'express' ? 'checked' : ''}><span>Express<small>Délai : 1 à 2 jours</small></span><b>${money(790)}</b></label><a class="action wide" href="${link('payment')}">Continuer vers le paiement →</a>` : `<p class="notice">Votre panier est vide.</p><a class="action wide" href="${link('cart')}">Revenir au panier</a>`;
if (step === 'payment') content = cart.quantity ? `<h2>Paiement</h2><p>Vérifiez votre récapitulatif, puis confirmez.</p><button id="pay" class="action wide">Payer ${money(amount.total)} →</button>` : `<p class="notice">Votre panier est vide.</p><a class="action wide" href="${link('cart')}">Revenir au panier</a>`;
if (step === 'tracking') content = cart.paid ? `<div class="success-mark" aria-hidden="true">✓</div><h2>Paiement accepté</h2><p>Commande BM-${cart.product.id.toUpperCase()}</p><ol class="timeline"><li class="done"><strong>Commande confirmée</strong><small>Votre paiement est validé.</small></li><li><strong>Préparation</strong><small>${cart.quantity} pack(s) de ${cart.product.name}.</small></li><li><strong>En acheminement</strong></li><li><strong>Livré</strong></li></ol><a class="action secondary wide" href="/shop">Retour aux boissons</a>` : `<h2>Aucun paiement enregistré</h2><a class="action wide" href="${link('payment')}">Revenir au paiement</a>`;
root.innerHTML = `<header class="shop-nav"><a class="wordmark" href="/">bear<br>minimum.</a><a href="/shop">Toutes les boissons ↗</a></header><main class="shop-shell"><span class="eyebrow">${cart.product.name} / Une pause bien méritée</span><h1>${titles[step]}</h1><p class="intro">Votre boisson préférée, un parcours tout en douceur.</p><ol class="steps">${steps.map(([key,name],i)=>`<li ${key === step ? 'class="active" aria-current="step"' : ''}><a href="${link(key,cart.paid)}"><span class="number">${i+1}</span>${name}</a></li>`).join('')}</ol><div class="checkout-grid"><section class="panel">${content}</section>${summary}</div></main><footer class="shop-footer"><span>Bear Minimum · Le goût des petites pauses.</span></footer>`;
const trigger = document.getElementById('drink');
if (trigger) {
  const list = document.getElementById('drink-list');
  const options = [...list.children];
  const toggle = (open, focus = true) => {
    list.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    if (focus) (open ? options.find(o => o.dataset.id === cart.product.id) : trigger).focus();
  };
  const choose = id => {
    if (id === cart.product.id) return toggle(false);
    cart.product = products.find(p => p.id === id);
    location.assign(link('cart'));
  };
  trigger.addEventListener('click', () => toggle(list.hidden));
  trigger.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); toggle(true); } });
  options.forEach(o => o.addEventListener('click', () => choose(o.dataset.id)));
  list.addEventListener('keydown', e => {
    const i = options.indexOf(document.activeElement);
    const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: options.length - 1 }[e.key];
    if (next !== undefined) { e.preventDefault(); options[(next + options.length) % options.length].focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) choose(options[i].dataset.id); }
    else if (e.key === 'Escape') { e.preventDefault(); toggle(false); }
    else if (e.key === 'Tab') toggle(false, false);
  });
  document.addEventListener('click', e => { if (!list.hidden && !e.target.closest('.drink-picker')) toggle(false, false); });
}
document.getElementById('quantity')?.addEventListener('change',e=>{const q=Number(e.target.value);cart.quantity=Number.isInteger(q)?Math.min(12,Math.max(0,q)):1;location.assign(link('cart'));});
document.querySelectorAll('input[name="delivery"]').forEach(input=>input.addEventListener('change',e=>{cart.delivery=e.target.value;location.assign(link('delivery'));}));
document.getElementById('pay')?.addEventListener('click',()=>location.assign(link('tracking',true)));
