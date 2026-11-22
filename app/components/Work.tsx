export default function Work() {
  return (
    <section id="work" className="selected-work" aria-labelledby="work-title">
      <h2 id="work-title">Selected work</h2>
      <div className="project-grid">
        <article className="project-card project-featured">
          <a
            className="project-image"
            href="https://olympicastores.com/"
            aria-label="Visit Olympica Stores"
          >
            <img
              loading="lazy"
              decoding="async"
              width={1500}
              height={746}
              src="/images/olympica-stores.webp"
              alt="Olympica Stores homepage and featured merchandise"
            />
          </a>
          <div className="project-copy">
            <p className="studio-label">E-COMMERCE / STORE OWNER</p>
            <h3>Olympica Stores</h3>
            <p>
              My print-on-demand e-commerce shop brings together a product catalogue, shopping cart
              and order tracking.
            </p>
            <a className="project-link" href="https://olympicastores.com/">
              Visit website <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
        <article className="project-card">
          <a
            className="project-image"
            href="https://smileclubdentistry.com/"
            aria-label="Visit Smile Club Dentistry"
          >
            <img
              loading="lazy"
              decoding="async"
              width={1400}
              height={756}
              src="/images/smile-club-dentistry.jpg"
              alt="Smile Club Dentistry and Orthodontics homepage"
            />
          </a>
          <div className="project-copy">
            <p className="studio-label">DENTAL PRACTICE / WEBSITE BUILD</p>
            <h3>Smile Club Dentistry</h3>
            <p>
              A website for a family dental and orthodontic practice in Houston, Texas. Patients can
              find each treatment quickly and book an appointment or call the team from any page.
            </p>
            <a className="project-link" href="https://smileclubdentistry.com/">
              Visit website ↗
            </a>
          </div>
        </article>
        <article className="project-card">
          <a
            className="project-image"
            href="https://www.myquickservedigital.co.uk/nhs"
            aria-label="Visit MyQuickServe NHS Application Support"
          >
            <img
              loading="lazy"
              decoding="async"
              width={826}
              height={934}
              src="/images/myquickserve-nhs.webp"
              alt="MyQuickServe NHS Application Support landing page"
            />
          </a>
          <div className="project-copy">
            <p className="studio-label">SERVICE LANDING PAGE / MYQUICKSERVE</p>
            <h3>MyQuickServe NHS Application Support</h3>
            <p>
              A specialist branch of MyQuickServe Digital Solutions that helps candidates with NHS
              job applications. The landing page explains the service and helps visitors compare
              support packages.
            </p>
            <a className="project-link" href="https://www.myquickservedigital.co.uk/nhs">
              Visit website <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
        <article className="project-card">
          <a className="project-image" href="https://flexxcbt.com/" aria-label="Visit FlexxCBT">
            <img
              loading="lazy"
              decoding="async"
              width={800}
              height={482}
              src="/images/flexxcbt.webp"
              alt="FlexxCBT practice dashboard shown on a laptop"
            />
          </a>
          <div className="project-copy">
            <p className="studio-label">EDTECH / ASSOCIATE DEVELOPER</p>
            <h3>FlexxCBT</h3>
            <p>
              I worked as an Associate Developer on FlexxCBT, an exam preparation platform for
              students sitting Nigeria’s UTME. The preview shows its practice dashboard and study
              materials.
            </p>
            <a className="project-link" href="https://flexxcbt.com/">
              Visit website <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
        <article className="project-card">
          <a
            className="project-image"
            href="https://www.ednaorumwense.com/"
            aria-label="Visit Edna’s portfolio"
          >
            <img
              loading="lazy"
              src="/images/edna-portfolio.webp"
              alt="Edna Orumwense content creator portfolio homepage"
            />
          </a>
          <div className="project-copy">
            <p className="studio-label">CREATOR PORTFOLIO / WEBSITE BUILD</p>
            <h3>Edna Orumwense</h3>
            <p>
              I built this portfolio to showcase Edna’s content creation, video editing and brand
              work, with a clear route for potential clients to get in touch.
            </p>
            <a className="project-link" href="https://www.ednaorumwense.com/">
              Visit website ↗
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
