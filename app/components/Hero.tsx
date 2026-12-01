import Image from "next/image";

export default function Hero() {
  return (
    <div className="flex items-center justify-center w-full">
      <section className="portfolio-hero" aria-labelledby="hero-title">
        <div className="portfolio-hero-heading">
          <p className="home-kicker">
            FULL-STACK DEVELOPER · NORTH EAST ENGLAND
          </p>
          <h1 id="hero-title">
            I build thoughtful digital products, from idea to launch.
          </h1>
          <p className="portfolio-hero-summary">
            I’m Divine, a full-stack developer with a product design background.
            I bring clear, considered experiences to life with React, Next.js
            and the wider JavaScript stack.
          </p>
          <div className="home-actions portfolio-hero-actions">
            <a className="hero-work" href="#work">
              Explore selected work <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="portfolio-feature-grid">
          <a className="operations-card" href="/operations">
            <div>
              <p className="operations-card-label">
                <span aria-hidden="true">✳</span> BUSINESS OPERATIONS SUPPORT
              </p>
              <h2>More time to focus on growing your business.</h2>
              <p className="operations-card-copy">
                I help founders organise the work behind the business, from lead
                management and inboxes to sales support and day-to-day
                coordination.
              </p>
            </div>
            <div className="operations-card-link">
              Explore operations support <span aria-hidden="true">↗</span>
            </div>
          </a>

          <a
            className="portrait-card"
            href="#about"
            aria-label="Meet Divine and learn more about him"
          >
            <Image
              src="/images/divine-portrait.png"
              alt="Divine Chris-Korie working at his desk"
              fill
              priority
              sizes="(max-width: 700px) 100vw, 50vw"
              className="portrait-card-image"
            />
            <span className="portrait-role-tag">
              DEVELOPER <span aria-hidden="true">+</span> DESIGNER
            </span>
            <span className="portrait-card-cta">
              A little more about me <span aria-hidden="true">↗</span>
            </span>
          </a>
        </div>
      </section>
    </div>
  );
}
