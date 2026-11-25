import type { Metadata } from "next";
import "../page.css";
import VaBar from "../components/operations/VaBar";
import VaHero from "../components/operations/VaHero";
import VaHelp from "../components/operations/VaHelp";
import VaHow from "../components/operations/VaHow";
import VaCta from "../components/operations/VaCta";
import VaFooter from "../components/operations/VaFooter";
import ScrollReveal from "../components/ScrollReveal";

export const metadata: Metadata = {
  title: "Business Operations Support · Divine Chris-Korie",
};

export default function OperationsPage() {
  return (
    <main id="operations" className="va-page" tabIndex={-1} aria-labelledby="va-title">
      <VaBar />
      <ScrollReveal>
        <VaHero />
        <VaHelp />
        <VaHow />
        <VaCta />
      </ScrollReveal>
      <VaFooter />
    </main>
  );
}
