import { stats } from "../siteData";

function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="kicker">About us</p>
          <h2>Welcome to Arieswolf Info Solutions</h2>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p>
            Arieswolf Info Solutions Pvt. Ltd. is a professional BPO service provider
            offering tailored inbound and outbound processes for global clients. We
            focus on quality, transparency, and long-term partnerships, helping
            businesses reduce operational costs while improving customer satisfaction.
          </p>
          <p className="about-copy">
            With a skilled team, modern infrastructure, and a client-centric approach,
            we ensure your business processes run smoothly, efficiently, and
            professionally.
          </p>
          <div className="about-grid">
            <article className="about-card">
              <h4>Our Mission</h4>
              <p>
                To deliver high-quality outsourcing solutions that empower businesses
                to scale faster and serve customers better.
              </p>
            </article>
            <article className="about-card">
              <h4>Our Vision</h4>
              <p>
                To become a trusted global name in customer support and business
                process outsourcing.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h3>10+ Years of Experience</h3>
          <div className="stats-grid">
            {stats.map((item) => (
              <article className="stat-card" key={item.label}>
                <h4>{item.value}</h4>
                <p>{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
