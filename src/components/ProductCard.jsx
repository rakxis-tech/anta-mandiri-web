import company from '../data/company.json';

export default function ProductCard({ product }) {
  const waLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Halo, saya tertarik dengan produk ${product.name}. Bisa info lebih lanjut?`)}`;

  return (
    <article className="product-card" id={`product-${product.id}`}>
      {product.badge && <span className="product-card-badge">{product.badge}</span>}
      {product.sla && (
        <span className="product-card-sla">⚡ Express</span>
      )}
      <img
        className="product-card-image"
        src={product.image}
        alt={product.name}
        loading="lazy"
        width="400"
        height="250"
      />
      <div className="product-card-body">
        <h3 className="product-card-title">{product.name}</h3>
        <p className="product-card-desc">{product.description}</p>
        <div className="product-card-features">
          {product.features.map((f, i) => (
            <span key={i} className="product-card-feature">{f}</span>
          ))}
        </div>
        <div className="product-card-footer">
          <span className="product-card-price">{product.startingPrice}</span>
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="product-card-cta">
            Pesan
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </article>
  );
}
