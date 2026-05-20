import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/session";

export default async function HeroSection() {
  const user = await getCurrentUser();
  const rewardsHref = user ? "/account" : "/login";

  return (
    <section className="hero-section hero-panel">
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="hero-title">
          Crafted to Perfection
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2.5rem', color: 'var(--sb-gray-dark)', fontWeight: '500' }}>
          Experience the finest coffee, expertly roasted and brewed just for you. Start your morning right or find your afternoon pick-me-up.
        </p>
        <div className="responsive-actions" style={{ justifyContent: 'center' }}>
          <Link href="/menu" className="button button-light">
            View Menu
          </Link>
          <Link href={rewardsHref} className="button button-outline-light">
            Join Rewards
          </Link>
        </div>
      </div>
    </section>
  );
}
