const features = [
  ["01", "Fast start", "App Router and a clean project structure are already in place."],
  ["02", "Ready to ship", "A Vercel configuration is included for a smooth deployment path."],
  ["03", "Your canvas", "Replace this page with the product you want to bring to life."],
];

export default function Home() {
  return (
    <main>
      <nav className="nav" aria-label="Main navigation">
        <a className="wordmark" href="#top">WEB<span>.</span></a>
        <a className="nav-link" href="mailto:hello@example.com">Say hello ↗</a>
      </nav>

      <section id="top" className="hero">
        <p className="eyebrow">A fresh beginning</p>
        <h1>Make something<br /><em>worth visiting.</em></h1>
        <p className="intro">
          Your Next.js foundation is live. Take this simple space and shape it into your next big idea.
        </p>
        <a className="cta" href="#next">Start building <span>↓</span></a>
      </section>

      <section id="next" className="features" aria-label="Project highlights">
        {features.map(([number, title, description]) => (
          <article className="feature" key={number}>
            <p className="number">{number}</p>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </section>

      <footer>
        <span>Built with Next.js</span>
        <span>© {new Date().getFullYear()}</span>
      </footer>
    </main>
  );
}
