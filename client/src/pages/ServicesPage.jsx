import { services, whyChoose } from "../siteData";

function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="kicker">Services</p>
          <h2>We provide BPO Contract Staffing Services</h2>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <p className="kicker blue">Why choose</p>
          <h3>Why choose Arieswolf?</h3>
          <div className="card-grid">
            {whyChoose.map((item) => (
              <article className="card" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="kicker blue">Employee experience</p>
          <h3>Employee-centered solutions for lasting success</h3>
          <div className="chip-list">
            <span className="chip">Seamless Onboarding</span>
            <span className="chip">Employee Engagement</span>
            <span className="chip">Growth & Development</span>
            <span className="chip">Workplace Satisfaction</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
