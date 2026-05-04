import hero from '../data/hero.json';
import company from '../data/company.json';

export default function Hero() {
  const waLink = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(company.whatsappMessage)}`;

  return (
    <section id="hero" className="hero" aria-label="Hero section">
      <div className="bg-grid"></div>
      <div className="bg-glow-orb" style={{ width: 400, height: 400, top: '-10%', right: '-10%', background: 'var(--color-accent-red)' }}></div>
      <div className="bg-glow-orb" style={{ width: 300, height: 300, bottom: '10%', left: '-5%', background: 'var(--color-accent-gold)' }}></div>

      <div className="container hero-content">
        <div className="hero-badge animate-fade-in-up">
          <span className="hero-badge-dot"></span>
          {hero.ctaSubtext}
        </div>

        <div className="hero-logo-wrapper animate-fade-in-up">
          <img src="/images/logo-premium-transparent.png" alt="Anta Mandiri Advertising" className="hero-main-logo" />
        </div>

        <h1 className="hero-title animate-fade-in-up delay-1">
          <span className="hero-title-accent">{hero.headline}</span>
        </h1>

        <p className="hero-subtitle animate-fade-in-up delay-2">
          {hero.subheadline}
        </p>

        <div className="hero-cta-group animate-fade-in-up delay-3">
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="hero-cta-primary" id="hero-cta">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.612.616l4.573-1.46A11.956 11.956 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.315 0-4.458-.764-6.182-2.054l-.432-.334-3.096.988.976-3.011-.37-.476A9.948 9.948 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
            {hero.ctaText}
          </a>
          <span className="hero-cta-secondary">
            ⚡ {hero.tagline}
          </span>
        </div>

        <div className="hero-stats animate-fade-in-up delay-4">
          {hero.stats.map((stat, i) => (
            <div key={i} className="hero-stat">
              <div className="hero-stat-value">{stat.value}</div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
