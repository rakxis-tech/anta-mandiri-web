import company from '../data/company.json';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <img src="/images/logo-premium-transparent.png" alt="Anta Mandiri Advertising" style={{ height: '45px', width: 'auto', objectFit: 'contain', marginBottom: 'var(--space-4)' }} />
            <p className="footer-brand-desc">{company.tagline}</p>
          </div>

          {/* Produk */}
          <div>
            <h3 className="footer-heading">Produk</h3>
            <a href="#produk" className="footer-link">Neon Box</a>
            <a href="#produk" className="footer-link">Huruf Timbul</a>
            <a href="#produk" className="footer-link">Plang Nama</a>
            <a href="#produk" className="footer-link">Spanduk & Banner</a>
            <a href="#produk" className="footer-link">Sticker & Wrapping</a>
            <a href="#produk" className="footer-link">X-Banner</a>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="footer-heading">Kontak</h3>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">📍</span>
              <span>{company.address}</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">📞</span>
              <span>{company.phone}</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">✉️</span>
              <span>{company.email}</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon">🕐</span>
              <span>{company.operatingHours}</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <span>© {year} {company.name}. All rights reserved.</span>
          <div className="footer-socials">
            {company.socialMedia.instagram && (
              <a href={company.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="Instagram">📸</a>
            )}
            {company.socialMedia.facebook && (
              <a href={company.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="Facebook">👥</a>
            )}
            {company.socialMedia.tiktok && (
              <a href={company.socialMedia.tiktok} target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="TikTok">🎵</a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
