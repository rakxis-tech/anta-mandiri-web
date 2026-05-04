import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import company from '../data/company.json';

export default function ProductCard({ product }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  
  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const waLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Halo, saya tertarik dengan produk ${product.name}. Bisa info lebih lanjut?`)}`;

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev <= 0 ? images.length - 1 : prev - 1));
  };

  const safeIdx = currentIdx >= images.length ? 0 : currentIdx;

  return (
    <article className="product-card" id={`product-${product.id}`}>
      {product.badge && <span className="product-card-badge">{product.badge}</span>}
      {product.sla && (
        <span className="product-card-sla">⚡ Express</span>
      )}
      <div className="product-card-image-wrapper" onClick={() => setIsPreviewOpen(true)}>
        <img
          className="product-card-image"
          src={images[safeIdx]}
          alt={product.name}
          loading="lazy"
          width="400"
          height="250"
        />
        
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
                <span key={i} className={`inline-indicator ${i === safeIdx ? 'active' : ''}`} />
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
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="product-card-cta">
            Pesan
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>

      {isPreviewOpen && createPortal(
        <div className="preview-modal-overlay" onClick={() => setIsPreviewOpen(false)}>
          <div className="preview-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="preview-modal-close" onClick={() => setIsPreviewOpen(false)} aria-label="Tutup Preview">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <img src={images[safeIdx]} alt={`Preview ${product.name}`} className="preview-modal-image" />
            
            {images.length > 1 && (
              <>
                <button className="preview-nav preview-prev" onClick={prevImage} aria-label="Sebelumnya">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                </button>
                <button className="preview-nav preview-next" onClick={nextImage} aria-label="Selanjutnya">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </button>
                <div className="preview-indicators">
                  {images.map((_, i) => (
                    <span key={i} className={`preview-indicator ${i === safeIdx ? 'active' : ''}`} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>,
        document.body
      )}
    </article>
  );
}
