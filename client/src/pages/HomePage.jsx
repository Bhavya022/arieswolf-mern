import { Link } from "react-router-dom";
import { expertise, services, stats, testimonials } from "../siteData";

function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="kicker">Welcome to Arieswolf Info Solutions Pvt. Ltd.</p>
          <h2>Your trusted partner for Inbound & Outbound BPO Solutions.</h2>
          <p>
            Arieswolf Info Solutions Pvt. Ltd. is a professional BPO service provider
            offering tailored inbound and outbound processes for global clients.
          </p>
          <div className="hero-tags">
            <span>Customer Support</span>
            <span>Order/Booking Management</span>
            <span>24/7 Support Solutions</span>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <h3>Our Expertise Includes</h3>
          <div className="chip-list">
            {expertise.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="business-columns">
            <article className="card">
              <h4>E-Commerce</h4>
              <p>Visit E-Commerce Platform</p>
              <Link className="simple-link" to="/ecommerce">
                Open E-commerce Page
              </Link>
            </article>
            <article className="card">
              <h4>BPO</h4>
              <ul>
                <li>Seller Onboarding</li>
                <li>Delivery Partner</li>
                <li>Outbound Sales</li>
                <li>Inbound</li>
              </ul>
            </article>
            <article className="card">
              <h4>Consultancy</h4>
              <p>Tie-ups with multiple companies for mail & support</p>
              <p>info@arieswolfservices.com</p>
            </article>
            <article className="card">
              <h4>Jobs</h4>
              <p>Upload your CV / Resume</p>
              <Link className="simple-link" to="/contact">
                Upload Your Resume
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <p className="kicker blue">Service</p>
          <h3>We provide BPO Contract Staffing Services</h3>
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

      <section className="section">
        <div className="container">
          <h3>Successful Future with Arieswolf</h3>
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

      <section className="section alt">
        <div className="container">
          <p className="kicker blue">Testimonials</p>
          <h3>What Do Clients Say ?</h3>
          <div className="card-grid two-col">
            {testimonials.map((item) => (
              <article className="card" key={item}>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
