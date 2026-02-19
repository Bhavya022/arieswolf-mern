import { Navigate, NavLink, useParams } from "react-router-dom";
import { footerServices } from "../siteData";

function ServiceDetailPage() {
  const { slug } = useParams();
  const service = footerServices.find((item) => item.slug === slug);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="kicker">Service</p>
          <h2>{service.title}</h2>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="card">
            <h4>{service.title}</h4>
            <p>{service.summary}</p>
            <p className="service-note">
              Arieswolf can tailor this service to your process, team size, and
              turnaround requirements.
            </p>
            <NavLink className="simple-link" to="/contact">
              Contact us for this service
            </NavLink>
          </article>
        </div>
      </section>
    </>
  );
}

export default ServiceDetailPage;
