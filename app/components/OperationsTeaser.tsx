import Link from "next/link";

export default function OperationsTeaser() {
  return (
    <section className="selected-work" aria-labelledby="va-teaser-title">
      <Link href="/operations" className="va-teaser">
        <span className="studio-label">ONGOING BUSINESS &amp; WEB OPERATIONS</span>{" "}
        <span id="va-teaser-title" className="va-teaser-title">
          I help founders set up and run their operations.
        </span>{" "}
        <span className="va-teaser-text">
          Lead management, inboxes, sales support and day-to-day coordination.
        </span>{" "}
        <span className="va-teaser-link">
          See business operations support <span aria-hidden="true">→</span>
        </span>
      </Link>
    </section>
  );
}
