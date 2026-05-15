import Link from "next/link";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="site-brand">
        Starbucks
      </Link>
      <Navbar />
    </header>
  );
}
