"use client";

import { BilvaNavbar } from "@/components/bilva/bilva-navbar";
import { BilvaFooter } from "@/components/bilva/bilva-footer";
import { BilvaMetalDiscoverSection } from "@/components/bilva/gold-collection/bilva-gold-discover-section";
import { BILVA_SITE_SHELL_CLASS } from "@/lib/bilva-site-shell";
import { GEMSTONES_PATH } from "@/lib/bilva-collection-routes";
import { GEMSTONE_PRODUCTS } from "@/data/bilva/gemstones";
import { BilvaGemstonesHero } from "./bilva-gemstones-hero";
import { BilvaGemstonesGuideBar } from "./bilva-gemstones-guide-bar";
import { BilvaGemstonesBrowse } from "./bilva-gemstones-browse";
import { BilvaGemstonesAssurance } from "./bilva-gemstones-assurance";
import { BilvaGemstonesCta } from "./bilva-gemstones-cta";
import styles from "./gemstones.module.css";

const GEMSTONE_DISCOVER_PRODUCTS = GEMSTONE_PRODUCTS.map((product) => ({
  id: product.id,
  title: product.title,
  subtitle: product.subtitle,
  price: product.price,
  image: product.image,
  alt: product.alt,
  badge: product.badge,
  href: `${GEMSTONES_PATH}#collection`,
}));

export function BilvaGemstonesPage() {
  return (
    <main className={`bilva-page ${styles["page"]}`}>
      <BilvaNavbar />
      <div className={BILVA_SITE_SHELL_CLASS}>
        <BilvaGemstonesHero />
        <BilvaGemstonesGuideBar />
        <BilvaGemstonesBrowse />
      </div>
      <BilvaMetalDiscoverSection
        presetKey="gemstones"
        products={GEMSTONE_DISCOVER_PRODUCTS}
      />
      <BilvaGemstonesAssurance />
      <BilvaGemstonesCta />
      <BilvaFooter showPreFooterCta={false} />
    </main>
  );
}
