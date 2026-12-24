// Les liens « Buy now » et « Shop the mixed pack » mènent à la page de paiement.
const slug = location.pathname.replace(/\.html$/, '').split('/').pop();
import { products } from './catalog.js';
const target = '/payment/' + (products.find(p => p.id === slug) || products[0]).id;
const fix = () => document.querySelectorAll('a[href]').forEach(a => {
  if (/^(buy now|shop the mixed pack)$/i.test(a.textContent.trim().replace(/\s+/g, ' ')) || /^(buy now\s*){2,}$/i.test(a.textContent.trim())) {
    if (a.getAttribute('href') !== target) a.setAttribute('href', target);
  }
});
fix();
new MutationObserver(fix).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });
