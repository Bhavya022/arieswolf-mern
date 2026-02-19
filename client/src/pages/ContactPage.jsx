import { contactInfo } from "../siteData";

function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="kicker">Contact us</p>
          <h2>Get in touch</h2>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <article className="card">
            <h4>Office Address</h4>
            <p>{contactInfo.address}</p>
            <h4>Email</h4>
            <p>{contactInfo.email}</p>
            <h4>Phone</h4>
            <p>{contactInfo.phone}</p>
          </article>
          <article className="card">
            <h4>Quick Contact Form</h4>
            <form className="contact-form">
              <input type="text" placeholder="Your name" />
              <input type="email" placeholder="Your email" />
              <input type="tel" placeholder="Phone number" />
              <textarea rows="5" placeholder="Message" />
              <button type="button">Send Inquiry</button>
            </form>
          </article>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
