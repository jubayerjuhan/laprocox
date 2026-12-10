import type { Metadata } from "next";
import "./design/tokens.css";
import "./design/bundle.css";
import "./globals.css";
import Header from "./_components/Header";
import Footer from "./_components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Laprocox — Custom software, built from scratch",
    template: "%s | Laprocox",
  },
  description:
    "Laprocox designs and engineers custom websites, mobile apps, CRMs and SaaS platforms end to end. One team, from the first whiteboard to the release that ships.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="lx">
        <div className="pg" data-theme="light">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
