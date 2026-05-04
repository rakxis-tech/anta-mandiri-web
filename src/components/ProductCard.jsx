import React, { useState } from 'react';
import company from '../data/company.json';
import LightboxCarousel from './LightboxCarousel';

export default function ProductCard({ product }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  
  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const waLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Halo, saya tertarik dengan produk ${product.name}. Bisa info lebih lanjut?`)}`;

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <article className="product-card" id={`product-${product.id}`}>
      {product.badge && <span className="product-card-badge">{product.badge}</span>}
      {product.sla && (
        <span className="product-card-sla">⚡ Express</span>
      )}
      <div className="product-card-image-wrapper">
        <img
          className="product-card-image"
          src={images[currentIdx]}
          alt={product.name}
          loading="lazy"
          width="400"
          height="250"
          onClick={() => setIsLightboxOpen(true)}
        />
        <div className="product-card-hover-overlay" onClick={() => setIsLightboxOpen(true)}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
        </div>
        
        {images.length > 1 && (
          <>
            <button className="inline-nav inline-prev" onClick={prevImage} aria-label="Sebelumnya">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <button className="inline-nav inline-next" onClick={nextImage} aria-label="Selanjutnya">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
            <div className="inline-indicators">
              {images.map((_, i) => (
                <span key={i} className={`inline-indicator ${i === currentIdx ? 'active' : ''}`} />
              ))}
            </div>
          </>
        )}
      </div>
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
      
      {isLightboxOpen && (
        <LightboxCarousel 
          images={images} 
          initialIndex={currentIdx}
          onClose={() => setIsLightboxOpen(false)} 
        />
      )}
    </article>
  );
}
