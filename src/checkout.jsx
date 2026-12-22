import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './checkout.css';

const products = {
  'caramel-latte': {
    name: 'Caramel Latte',
    line: 'Espresso, cold milk, slow-cooked caramel.',
    image: '/_external/framerusercontent.com/images/YMjQ1avcIx2lISSOzSqUbKvjg_d0d0d362.webp',
    colour: '#cf9150',
    pack: '12 × 330 ml cans',
    price: 34,
  },
  'chocolate-mocha': {
    name: 'Chocolate Mocha',
    line: 'Dark cocoa, espresso, chocolate drizzle.',
    image: '/_external/framerusercontent.com/images/O3GMCcqrcKW2txMpKLTSyWMALc_42809b32.webp',
    colour: '#4b3027',
    pack: '12 × 330 ml cans',
    price: 34,
  },
  'iced-coffee': {
    name: 'Iced Coffee',
    line: '18-hour cold brew, softened with milk.',
    image: '/_external/framerusercontent.com/images/pyWHSi5fiMva2FmJcd92TtKfFs_5c0aa1df.webp',
    colour: '#e2c29c',
    pack: '12 × 330 ml cans',
    price: 34,
  },
  'peach-tea': {
    name: 'Peach Tea',
    line: 'Sun-ripe peach, cold-steeped black tea.',
    image: '/_external/framerusercontent.com/images/avzlqz13BdVXAYANnmR5pl3cSR0_4c35cbea.webp',
    colour: '#d7652c',
    pack: '12 × 330 ml cans',
    price: 34,
  },
  'raspberry-matcha': {
    name: 'Raspberry Matcha',
    line: 'Stone-ground matcha, crushed raspberries.',
    image: '/_external/framerusercontent.com/images/yXbSbj1c6JTGKacSYBFAaZFLY_b846023f.webp',
    colour: '#cfe2b4',
    pack: '12 × 330 ml cans',
    price: 34,
  },
  'sesame-coffee': {
    name: 'Sesame Coffee',
    line: 'Black sesame, cold milk, cold brew.',
    image: '/_external/framerusercontent.com/images/Re74QkjadcUFZ5abPTzqOvWZg_5c0aa1df.webp',
    colour: '#efe5d5',
    pack: '12 × 330 ml cans',
    price: 34,
  },
  'mixed-pack': {
    name: 'The Mixed Pack',
    line: 'A little bit of every good thing.',
    image: '/_external/framerusercontent.com/images/avzlqz13BdVXAYANnmR5pl3cSR0_4c35cbea.webp',
    colour: '#d9c3a6',
    pack: '12 × 330 ml cans · assorted flavours',
    price: 34,
    priceNote: 'Demo price — confirm the mixed-pack price before launch.',
  },
};

const money = value => new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
}).format(value);

function Checkout() {
  const requested = new URLSearchParams(window.location.search).get('product');
  const initialProduct = Object.hasOwn(products, requested) ? requested : 'iced-coffee';
  const [productKey, setProductKey] = useState(initialProduct);
  const [quantity, setQuantity] = useState(1);
  const [showPreview, setShowPreview] = useState(false);
  const product = products[productKey];
  const subtotal = product.price * quantity;
  const backUrl = productKey === 'mixed-pack' ? '/shop' : `/flavours/${productKey}`;

  function chooseProduct(event) {
    const nextKey = event.target.value;
    setProductKey(nextKey);
    const url = new URL(window.location.href);
    url.searchParams.set('product', nextKey);
    window.history.replaceState({}, '', url);
  }

  function previewOrder(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    event.currentTarget.reset();
    setShowPreview(true);
  }

  return (
    <div className="checkout-page" style={{ '--flavour': product.colour }}>
      <div className="preview-ribbon">
        <span className="preview-dot" /> Checkout preview · No payment is collected or charged
      </div>

      <header className="checkout-header">
        <a className="checkout-logo" href="/" aria-label="Bear Minimum home">
          <img src="/_external/framerusercontent.com/images/RtbVzdtkPdP1qnPfh6yfUb4npPI_7a9bfcdf.png" alt="Bear Minimum" />
        </a>
        <div className="header-checkout-label"><span>01</span> CHECKOUT</div>
        <a className="header-back" href={backUrl}>Back to {productKey === 'mixed-pack' ? 'shop' : product.name}</a>
      </header>

      <main className="checkout-layout">
        <section className="checkout-form-column">
          <a className="return-link" href={backUrl}><span aria-hidden="true">←</span> Back to {productKey === 'mixed-pack' ? 'shop' : product.name}</a>
          <p className="eyebrow">GOOD THINGS, ON THEIR WAY</p>
          <h1>Make it<br /><em>official.</em></h1>
          <p className="checkout-intro">A few details, then you’re all set. This page is a checkout design preview.</p>

          <form className="checkout-form" onSubmit={previewOrder}>
            <section className="form-section">
              <div className="section-heading"><span>01</span><h2>Contact</h2></div>
              <label className="field full-field">
                <span>Email address</span>
                <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
              </label>
            </section>

            <section className="form-section">
              <div className="section-heading"><span>02</span><h2>Delivery details</h2></div>
              <label className="field full-field">
                <span>Full name</span>
                <input name="name" placeholder="Your name" autoComplete="name" required />
              </label>
              <label className="field full-field">
                <span>Address</span>
                <input name="address" placeholder="Street address" autoComplete="street-address" required />
              </label>
              <div className="field-row">
                <label className="field"><span>City</span><input name="city" placeholder="City" autoComplete="address-level2" required /></label>
                <label className="field"><span>Postcode</span><input name="postcode" placeholder="Postcode" autoComplete="postal-code" required /></label>
              </div>
              <label className="field full-field">
                <span>Country</span>
                <select name="country" defaultValue="US" autoComplete="country-name">
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="GB">United Kingdom</option>
                  <option value="AU">Australia</option>
                  <option value="FR">France</option>
                </select>
              </label>
            </section>

            <section className="form-section payment-section">
              <div className="section-heading"><span>03</span><h2>Payment</h2></div>
              <div className="payment-preview">
                <div className="payment-icon" aria-hidden="true">↗</div>
                <div><strong>Card or digital wallet</strong><p>Secure payment fields appear after a payment provider is connected.</p></div>
                <span className="not-connected">NOT CONNECTED</span>
              </div>
              <p className="privacy-note">This preview does not send or save the details you enter.</p>
            </section>

            <button className="place-order" type="submit">Preview order <span aria-hidden="true">↗</span></button>
            <p className="button-note">No order will be placed and no payment will be taken.</p>
          </form>
        </section>

        <aside className="order-card" aria-label="Order summary">
          <div className="order-card-top"><span>YOUR BAG</span><span>01 / 01</span></div>
          <div className="order-product-art" style={{ backgroundColor: product.colour }}>
            <img src={product.image} alt={`${product.name} can`} />
            <span className="art-stamp">BEAR<br />MINIMUM</span>
          </div>
          <label className="product-picker">
            <span>YOUR FLAVOUR</span>
            <select value={productKey} onChange={chooseProduct} aria-label="Choose a flavour">
              <option value="caramel-latte">Caramel Latte</option>
              <option value="chocolate-mocha">Chocolate Mocha</option>
              <option value="iced-coffee">Iced Coffee</option>
              <option value="peach-tea">Peach Tea</option>
              <option value="raspberry-matcha">Raspberry Matcha</option>
              <option value="sesame-coffee">Sesame Coffee</option>
              <option value="mixed-pack">The Mixed Pack</option>
            </select>
          </label>
          <p className="product-line">{product.line}</p>
          <div className="pack-and-quantity">
            <span>{product.pack}</span>
            <div className="quantity-control" aria-label="Quantity">
              <button type="button" onClick={() => setQuantity(value => Math.max(1, value - 1))} aria-label="Reduce quantity">−</button>
              <span aria-live="polite">{quantity}</span>
              <button type="button" onClick={() => setQuantity(value => Math.min(99, value + 1))} aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div className="summary-lines">
            <div><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
            <div><span>Shipping</span><span className="pending">Set before launch</span></div>
            <div><span>Tax</span><span className="pending">Set before launch</span></div>
            <div className="summary-total"><span>Total preview</span><strong>{money(subtotal)}*</strong></div>
          </div>
          <p className="price-note">*Shipping and tax are not included. {product.priceNote || 'Displayed product prices come from the site preview and need confirmation before launch.'}</p>
          <div className="order-card-foot"><span>COFFEE BAR &amp; COLD DRINKS</span><span>BEAR MINIMUM ®</span></div>
        </aside>
      </main>

      <footer className="checkout-footer"><span>© 2026 Bear Minimum</span><span>Demo checkout · No payment details are stored</span></footer>

      {showPreview && (
        <div className="preview-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setShowPreview(false); }}>
          <section className="preview-modal" role="dialog" aria-modal="true" aria-labelledby="preview-title">
            <span className="modal-mark" aria-hidden="true">BM</span>
            <p className="eyebrow">PREVIEW ONLY</p>
            <h2 id="preview-title">No payment was taken.</h2>
            <p>This checkout is not connected to a payment provider. No order was placed, and the details you entered were not sent or saved.</p>
            <button type="button" className="place-order modal-close" onClick={() => setShowPreview(false)}>Back to checkout</button>
          </section>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('checkout-root')).render(<Checkout />);
