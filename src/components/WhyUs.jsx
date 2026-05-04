import company from '../data/company.json';

export default function WhyUs() {
  return (
    <section id="keunggulan" className="section why-us" aria-labelledby="whyus-title">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title" id="whyus-title">Mengapa Kami?</h2>
          <p className="section-subtitle">Keunggulan yang menjadikan kami mitra visual branding pilihan Anda</p>
        </div>
        <div className="why-us-grid">
          {company.usps.map((usp, i) => (
            <div key={i} className="why-us-card">
              <div className="why-us-icon">{usp.icon}</div>
              <h3 className="why-us-title">{usp.title}</h3>
              <p className="why-us-desc">{usp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
