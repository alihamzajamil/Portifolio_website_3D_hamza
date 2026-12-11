"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import AppOverlays from "@/components/app-overlays";

/**
 * Wraps the app shell. The `/components*` showcase and `/admin` routes are
 * rendered bare so their interfaces stay isolated from the portfolio chrome.
 */
export default function SiteFrame({
  children,
  githubStars,
}: {
  children: React.ReactNode;
  githubStars?: React.ReactNode;
}) {
  const pathname = usePathname();
  const bare =
    pathname?.startsWith("/components") ||
    pathname === "/admin" ||
    pathname?.startsWith("/admin/");

  if (bare) return <>{children}</>;

  return (
    <>
      <Header githubStars={githubStars} />
      {children}
      <Footer />
      <AppOverlays />
    </>
  );
}
