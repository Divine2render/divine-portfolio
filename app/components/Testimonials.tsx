export default function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="t-title">
      <p className="studio-label">CLIENT FEEDBACK</p>
      <h2 id="t-title">What clients say</h2>
      <div className="t-grid">
        <figure className="t-card">
          <blockquote>
            “The way my portfolio was built has actually given me an edge over other content
            creators. I have been getting emails ever since! Divine is good.”
          </blockquote>
          <figcaption>
            <strong>Edna</strong>
            <span>Content creator · Portfolio website</span>
          </figcaption>
        </figure>
        <figure className="t-card">
          <blockquote>
            “He delivered my website very quickly and implemented all the fixes as I was saying it.
            Fantastic work!”
          </blockquote>
          <figcaption>
            <strong>Dr Philip</strong>
            <span>Smile Club Dentistry &amp; Orthodontics, Houston</span>
          </figcaption>
        </figure>
        <figure className="t-card">
          <blockquote>
            “The quality and speed is unbelievable. He built my logistics website in four days and
            nothing has broken since then!”
          </blockquote>
          <figcaption>
            <strong>Joanne</strong>
            <span>Logistics website</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
