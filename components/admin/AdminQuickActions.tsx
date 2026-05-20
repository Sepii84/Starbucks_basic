"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

type AdminQuickActionsProps = {
  orderCount: number;
  messageCount: number;
  featuredCount: number;
};

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function AdminQuickActions({
  orderCount,
  messageCount,
  featuredCount,
}: AdminQuickActionsProps) {
  const router = useRouter();

  return (
    <div className="quick-actions">
      <Button
        variant="primary"
        type="button"
        onClick={() => window.dispatchEvent(new Event("admin-add-menu-item"))}
        className="mobile-full"
        style={{ width: "100%", textAlign: "left" }}
      >
        Add New Menu Item
      </Button>
      <Link href="/menu" className="button button-secondary">
        View Public Menu
      </Link>
      <Button
        variant="secondary"
        type="button"
        onClick={() => scrollToId("admin-orders")}
        className="mobile-full"
        style={{ width: "100%", textAlign: "left" }}
      >
        View Orders ({orderCount})
      </Button>
      <Button
        variant="secondary"
        type="button"
        onClick={() => scrollToId("admin-contact-messages")}
        className="mobile-full"
        style={{ width: "100%", textAlign: "left" }}
      >
        View Contact Messages ({messageCount})
      </Button>
      <Button
        variant="secondary"
        type="button"
        onClick={() => router.refresh()}
        className="mobile-full"
        style={{ width: "100%", textAlign: "left" }}
      >
        Refresh Dashboard
      </Button>
      <Button
        variant="secondary"
        type="button"
        onClick={() => window.dispatchEvent(new Event("admin-filter-featured"))}
        className="mobile-full"
        style={{ width: "100%", textAlign: "left" }}
      >
        Manage Featured Items ({featuredCount})
      </Button>
    </div>
  );
}
