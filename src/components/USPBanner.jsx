export default function USPBanner() {
  const items = [
    { icon: '⚡', text: 'Pesan Pagi, Pasang Sore' },
    { icon: '🏭', text: 'Produksi In-House' },
    { icon: '🎯', text: 'Custom & Terstandarisasi' },
    { icon: '✅', text: 'Garansi Kualitas' },
    { icon: '🚀', text: 'SLA Tercepat' },
    { icon: '💎', text: 'Presisi Estetika' },
  ];

  const doubled = [...items, ...items];

  return (
    <div className="usp-banner" aria-label="Keunggulan kami">
      <div className="usp-banner-track">
        {doubled.map((item, i) => (
          <div key={i} className="usp-banner-item">
            {item.icon} <span>{item.text}</span> •
          </div>
        ))}
      </div>
    </div>
  );
}
