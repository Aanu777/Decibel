const modules = [
  {
    number: "01",
    title: "Audio analyzer",
    description: "Extract tempo, key, loudness, spectral features and technical metadata.",
    status: "Coming in MVP",
  },
  {
    number: "02",
    title: "Music library",
    description: "Keep your audio collection organized, searchable and entirely local.",
    status: "Coming in MVP",
  },
  {
    number: "03",
    title: "Track comparison",
    description: "Compare measurable audio characteristics across two tracks.",
    status: "Planned",
  },
];

export default function Home() {
  return (
    <main className="shell">
      <nav className="topbar" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="decibel home">
          <span className="brand-mark" aria-hidden="true">d.</span>
          <span>decibel</span>
        </a>
        <span className="local-indicator">
          <span className="status-dot" />
          LOCAL WORKSPACE
        </span>
      </nav>

      <section className="hero">
        <p className="eyebrow">MUSIC INTELLIGENCE STUDIO</p>
        <h1>Understand<br /><span>your sound.</span></h1>
        <p className="intro">
          A focused workspace for exploring the technical character of your music.
          Your library stays on your machine.
        </p>
        <div className="hero-actions">
          <a className="primary-action" href="#workspace">Explore workspace <span aria-hidden="true">↗</span></a>
          <span className="privacy-note">Local-first by design</span>
        </div>
        <div className="waveform" aria-label="Decorative audio waveform">
          {Array.from({ length: 70 }, (_, index) => {
            const height = 12 + Math.abs(Math.sin(index * 0.49) * Math.cos(index * 0.17)) * 78;
            return <span key={index} style={{ height: `${height}%` }} />;
          })}
        </div>
      </section>

      <section className="workspace" id="workspace">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h2>Built around the audio.</h2>
          </div>
          <span className="phase-label">FOUNDATION / 00</span>
        </div>
        <div className="module-grid">
          {modules.map((module) => (
            <article className="module-card" key={module.number}>
              <span className="module-number">{module.number}</span>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <span className="module-status">{module.status}</span>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <span>decibel / 0.1.0</span>
        <span>Audio stays yours.</span>
      </footer>
    </main>
  );
}
