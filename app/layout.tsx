import type { Metadata } from "next";
import WhatsAppButton from "./components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Divine Chris-Korie · Full-Stack Web Developer",
  description:
    "UK-trained full-stack web developer with 6+ years' experience and a product design background. High-performance e-commerce, AI web apps, landing pages, booking systems and membership portals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap"
        />
      </head>
      <body>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
