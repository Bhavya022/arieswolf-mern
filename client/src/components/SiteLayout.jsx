import { NavLink, Outlet } from "react-router-dom";
import { contactInfo, footerServices } from "../siteData";

function SiteLayout() {
  return (
    <div className="site">
      <div className="contact-strip">
        <div className="container row-between">
          <p>{contactInfo.email}</p>
          <p>{contactInfo.phone}</p>
        </div>
      </div>

      <header className="topbar">
        <div className="container row-between">
          <h1 className="logo">Arieswolf Info Solutions</h1>
          <nav className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/contact">Contact Us</NavLink>
            <NavLink to="/ecommerce">E-commerce Solutions</NavLink>
          </nav>
          <NavLink className="cta-link" to="/contact">
            Get started
          </NavLink>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h4>Quick Links</h4>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/contact">Contact Us</NavLink>
          </div>
          <div>
            <h4>Services</h4>
            {footerServices.map((service) => (
              <NavLink key={service.slug} to={`/services/${service.slug}`}>
                {service.title}
              </NavLink>
            ))}
          </div>
          <div>
            <h4>Get in touch</h4>
            <p>{contactInfo.address}</p>
            <p>{contactInfo.email}</p>
            <p>{contactInfo.phone}</p>
          </div>
        </div>
        <div className="container copy-row">
          <p>Copyright © 2026 Arieswolf Info Solutions Pvt. Ltd. | All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default SiteLayout;
