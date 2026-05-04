import testimonials from '../data/testimonials.json';

export default function Testimonials() {
  return (
    <section id="testimoni" className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title" id="testimonials-title">{testimonials.sectionTitle}</h2>
          <p className="section-subtitle">{testimonials.sectionSubtitle}</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.items.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="testimonial-stars">
                {Array.from({ length: t.rating }, (_, i) => (
                  <span key={i} className="testimonial-star">★</span>
                ))}
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.avatar}</div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
