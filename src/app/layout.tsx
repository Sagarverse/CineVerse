import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "CineVerse — The Open Creative Economy for Independent Cinema",
  description: "Where filmmakers, artists, investors, and fans come together to develop, fund, produce, and distribute stories. Join the open-source revolution in independent cinema.",
  keywords: "indie film, filmmaking, crowdfunding, film investment, open source cinema, talent marketplace, film distribution",
  openGraph: {
    title: "CineVerse — The Open Creative Economy for Independent Cinema",
    description: "Where filmmakers, artists, investors, and fans build stories together.",
    type: "website",
    siteName: "CineVerse",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ minHeight: '100vh' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
