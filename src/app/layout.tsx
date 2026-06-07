import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "التراث الإسلامي — السيرة النبوية التفاعلية",
  description:
    "استكشف حياة النبي محمد ﷺ من خلال تجربة تفاعلية غامرة تجمع بين جدول زمني متحرك وخريطة تاريخية متزامنة.",
  keywords: ["السيرة النبوية", "النبي محمد", "التاريخ الإسلامي", "الإسلام", "خريطة تفاعلية"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="relative z-10 min-h-screen pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
