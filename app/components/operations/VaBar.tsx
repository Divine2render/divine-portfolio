import Link from "next/link";

export default function VaBar() {
  return (
    <header className="va-bar">
      <Link href="/" className="va-brand">
        <span className="va-logo">DC</span>
        <span>Divine Chris-Korie</span>
      </Link>
      <Link href="/" className="va-back">
        <span aria-hidden="true">←</span> Back to main site
      </Link>
    </header>
  );
}
