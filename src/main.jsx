import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import pages from '../pages.json';
import '../public/checkout/entry.js';

function BearRuntime() {
  useEffect(() => {
    const onNavigate = event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element && event.target.closest('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      const path = decodeURIComponent(url.pathname).replace(/^\/|\/$/g, '');
      const page = path || 'index';
      if (pages.includes(page) || pages.includes(page + '.html')) {
        event.preventDefault();
        event.stopImmediatePropagation();
        location.assign(url.href);
      }
    };
    const onSubmit = event => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || !form.hasAttribute('data-framer-form')) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      let notice = form.querySelector('[data-local-notice]');
      if (!notice) {
        notice = document.createElement('p');
        notice.dataset.localNotice = 'true';
        notice.setAttribute('role', 'status');
        form.appendChild(notice);
      }
      notice.textContent = 'This form is not available yet.';
    };
    window.addEventListener('submit', onSubmit, true);
    window.addEventListener('click', onNavigate, true);
    const script = document.createElement('script');
    script.type = 'module';
    script.src = '/_external/framerusercontent.com/sites/5bonWynhRgdyiiiOMO5RwX/script_main.7NSA7kjg.mjs';
    document.body.appendChild(script);
    return () => {
      window.removeEventListener('submit', onSubmit, true);
      window.removeEventListener('click', onNavigate, true);
    };
  }, []);
  return null;
}

createRoot(document.getElementById('bear-runtime')).render(<BearRuntime />);
