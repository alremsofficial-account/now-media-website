import { useState } from "react";

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path}`;

const services = [
  {
    number: "01",
    title: "Branding & rebrand",
    copy: "Brand strategy, positioning, identity systems, naming, voice and tone. We build brand systems from positioning down, not the logo up.",
    price: "₹5L to ₹25L",
  },
  {
    number: "02",
    title: "Websites & platforms",
    copy: "Marketing sites and bespoke web applications, built fast. Attribution and analytics wired in from day one. Performance and SEO baked in.",
    price: "₹6L to ₹20L",
  },
  {
    number: "03",
    title: "AI automation",
    copy: "Founder dashboards, CRM automation, multi-outlet reporting, and AI products designed to be cited by LLMs.",
    price: "₹5L to ₹30L",
  },
  {
    number: "04",
    title: "Content production",
    copy: "Photography, video, motion graphics, and AI product imagery for brands that need to keep showing up.",
    price: "Scoped to the brief",
  },
];

const projects = [
  ["Kiwaro", "Home Interiors", "Bangalore", asset("media/work-kiwaro.webp")],
  ["Avera", "Hospitality", "Bangalore", asset("media/work-avera.webp")],
  ["Koho", "Food and Beverage", "Bangalore", asset("media/work-koho.webp")],
  ["Kura", "Food and Beverage", "Bangalore", asset("media/work-kura.webp")],
  ["Pibbles Bakery", "Food and Beverage", "Bangalore", asset("media/work-pibbles.webp")],
  ["Dr. Pal's NewME", "Health and Wellness", "Chennai", asset("media/work-newme.webp")],
];

const faqs = [
  ["What is NOW Media?", "NOW Media is a Bangalore-based creative studio founded in 2019 by Nithin Koshy and Divya Maben. The studio builds brand identity systems, websites, content systems, and AI automation as one connected stack."],
  ["What does NOW Media do differently from other Bangalore agencies?", "Every engagement starts with a Discovery Blueprint. Brand, website, AI automation, and content are built in-house by one team, and every client gets a custom dashboard."],
  ["Who founded NOW Media?", "NOW Media was founded by Nithin Koshy and Divya Maben in 2019, combining business, technology, retail, hospitality, and independent creative direction."],
  ["What is the Discovery Blueprint?", "Our proprietary AI-augmented brand intake methodology becomes the source of truth that strategist, designer, copywriter, and engineer all work from."],
  ["What is NOW Media's typical project cost?", "Branding engagements range from ₹5L to ₹25L. Website engagements range from ₹6L to ₹20L. AI automation engagements range from ₹5L to ₹30L."],
  ["Where is NOW Media located?", "NOW Media is headquartered in Bangalore, Karnataka, India, and works with clients across India, the Middle East, and worldwide."],
];

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main>
      <nav className="site-nav">
        <a className="logo" href="#top" aria-label="NOW home">now.</a>
        <div className="nav-links">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#thinking">Thinking</a>
          <a href="#studio">Studio</a><a href="#careers">Careers</a>
        </div>
        <div className="nav-actions">
          <button className="search" aria-label="Search">⌕</button>
          <a className="login" href="#footer"><i /> Client login</a>
          <a className="quote-btn" href="#scope">Get a quote <Arrow /></a>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
      {menuOpen && <div className="mobile-menu">
        {["Work", "Services", "Thinking", "Studio", "Careers"].map((item) =>
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
        )}
      </div>}

      <section id="top" className="hero">
        <div className="hero-shade" />
        <div className="hero-content">
          <h1>We design <em>brands</em><br />for businesses<br />that want to win</h1>
          <span className="period">.</span>
          <p>A strategy-led creative studio building brand identity systems, websites,<br className="desktop" /> content, and AI automation, as one connected stack for founders.</p>
          <a href="#scope" className="light-btn">Build your scope <Arrow /></a>
          <div className="industries"><small>Industries we know inside-out</small><strong>Hospitality</strong></div>
        </div>
      </section>

      <section className="partners">
        <div className="rounded-panel">
          <h2>Reliable partners for founders<br />& leadership teams worldwide.</h2>
          <div className="wordmarks"><b>NewME</b><b>A V E R A</b><b>KINE.AI</b><b>Drive FITT</b><b>Lucky Chan</b></div>
        </div>
      </section>

      <section className="work-strip" id="work">
        <div className="section-heading"><h2>A look at the <span>work</span>.</h2><a href="#">View all work <Arrow /></a></div>
        <div className="project-row">
          {projects.slice(0, 5).map((project) => <figure key={project[0]}><img src={project[3]} alt={project[0]} /><figcaption>{project[0]} <Arrow /></figcaption></figure>)}
        </div>
      </section>

      <section id="services" className="services">
        <div className="section-heading"><h2>Four services.<br />One <span>operating model</span>.</h2></div>
        <div className="service-list">
          {services.map((service) => <article key={service.number}>
            <small>{service.number}</small>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
            <div><span>Typical engagement</span><b>{service.price}</b></div>
            <a href="#">View service <Arrow /></a>
          </article>)}
        </div>
      </section>

      <section className="products">
        <div className="section-heading dark-heading">
          <h2>We don't just <span>sell</span> AI tools.<br />We <span>ship</span> them.</h2>
          <p>Two real products, built under the same parent company and used in the market today.</p>
        </div>
        <div className="product-grid">
          <article>
            <small><i /> Live · Publicly available</small><h3>Brandauditor.ai</h3>
            <p>Domain, social, trademark, and search availability for a new brand name in one workflow.</p>
            <img src="/media/product-audit.png" alt="Brandauditor product" />
            <a href="#">Try it <Arrow /></a>
          </article>
          <article>
            <small><i /> Internal · Coming soon</small><h3>Operations Command Center</h3>
            <p>The platform we run NOW Media on. CRM, scopes, projects, invoicing, and AI assistants.</p>
            <img src={asset("media/product-audit.png")} alt="Brandauditor product" />

<img src={asset("media/product-command.png")} alt="Operations Command Center" />

<img src={asset("media/beyond.jpg")} alt="Beyond the Brief" />
            <a href="#">Build one for your business <Arrow /></a>
          </article>
        </div>
      </section>

      <section id="thinking" className="thinking">
        <div className="section-heading"><h2>Editorial takes on brand, <span>AI</span>, and India.</h2></div>
        {[
          "Healthcare Branding in India: Building Clinic Trust Without Looking Like a Hospital Ad",
          "How to Brief a Branding Agency: The Checklist That Prevents a Bad Engagement",
          "Fitness Studio Branding in India: Identity Systems for Gyms & Performance Labs",
        ].map((title, i) => <article key={title}><small>Branding<br />{i === 0 ? "12" : "8"} Oct 2026</small><h3>{title}</h3><a href="#">Read <Arrow /></a></article>)}
      </section>

      <section className="framework">
        <h2>A brand is doing its job<br />when it does three things<br /><span>at once</span>.</h2>
        <div className="framework-grid">
          <article><b>01</b><h3>Has a real market positioning.</h3><p>Research and our Discovery Blueprint methodology arrive at a strategic position in a crowded market.</p></article>
          <article><b>02</b><h3>Same language across touchpoints.</h3><p>The visual and verbal language is consistent across online and offline brand experiences.</p></article>
          <article><b>03</b><h3>Travels through hands and time.</h3><p>A system that can scale and be used by stakeholders, vendors, and AI tools with ease.</p></article>
        </div>
      </section>

      <section id="studio" className="studio">
        <div><small>ABOUT THE STUDIO</small><h2>Seven years. 250+ projects.<br />Counting.</h2></div>
        <div><p>NOW is a creative studio built around business outcomes, not design awards. Our philosophy: provide <span>world-class creative support</span> to founders and business leaders <span>at speed</span>.</p><p>Pretty is a side effect.<br /><b>Strategy is the compass.</b></p><a href="#">Read our story <Arrow /></a></div>
      </section>

      <section className="featured">
        <div className="section-heading"><h2>Real brands.<br />Real <span>results</span>.</h2></div>
        <div className="featured-grid">
          {projects.map((project, i) => <article key={project[0]}><img src={project[3]} alt={project[0]} /><small>0{i + 1}/</small><h3>{project[0]}</h3><p>{project[1]} · {project[2]}</p></article>)}
        </div>
      </section>

      <section id="scope" className="scope">
        <h2>Working <span>on something new?</span><br />Plan your budget in <em>a few minutes</em></h2>
        <p>Choose your services, see an approximate project budget, then book a scope review with our team.</p>
        <a href="#" className="orange-btn">Plan my project <Arrow /></a>
        <div className="scope-trust"><b>200+</b> brands built with this exact stack <i /><b>5 days</b> to get onboarded</div>
      </section>

      <section className="testimonial">
        <small>THE WORK, IN THEIR WORDS</small>
        <blockquote>“I'm really impressed with the work NOW does. You don't get to see many people who are not only good people but also impeccably amazing at what they do.”</blockquote>
        <div><b>Dimitrius</b><span>Marketing · Tessa</span><nav>← &nbsp; 01 / 12 &nbsp; →</nav></div>
      </section>

      <section className="beyond">
        <div><h2>Beyond the <span>Brief</span>.</h2><p>A mini-documentary series where founders and operators talk about the brief, the build, and what shipped.</p></div>
        <a className="video-card" href="#"><img src="/media/beyond.jpg" alt="Beyond the Brief" /><i>▶</i><b>The Invictus Rebrand <Arrow /></b></a>
      </section>

      <section className="faq">
        <h2>Things founders ask before<br /><span>hiring us</span>.</h2>
        <div>{faqs.map(([q, a], i) => <article key={q}>
          <button onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{q}</span><b>{openFaq === i ? "−" : "+"}</b></button>
          {openFaq === i && <p>{a}</p>}
        </article>)}</div>
      </section>

      <section id="careers" className="careers">
        <h2>Want to <span>work</span> with us?</h2>
        <p>Designers, engineers, video editors, social leads, and operators. If you'd ship the right brand instead of the safe one, take a look.</p>
        <a href="#">See all open roles <Arrow /></a>
      </section>

      <footer id="footer">
        <h2>An independent creative studio in Bangalore building <span>brand identity</span>, <span>websites</span>, web apps, and <span>AI automation</span> for ambitious businesses.</h2>
        <div className="footer-contact"><a href="mailto:hello@nowmedia.in">hello@nowmedia.in</a><a href="tel:+919900650466">+91 99006 50466</a></div>
        <div className="footer-bottom"><b>now.</b><span>Founded in Bangalore · Working globally</span><span>© 2026 NOW Media</span></div>
      </footer>
      <button className="nora">◯ &nbsp; Ask NORA</button>
    </main>
  );
}
