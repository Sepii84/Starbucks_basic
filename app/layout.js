import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";
import "@/styles/layout.css";
import "@/styles/buttons.css";
import "@/styles/cards.css";

export const metadata = {
  title: "Starbucks Basic",
  description: "Basic Starbucks-inspired website structure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Antigravity: refine the shared site layout here. */}
        <Header />
        <main className="site-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
