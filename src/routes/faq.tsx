"use client";

import { BilvaNavbar } from "@/components/bilva/bilva-navbar";
import { BilvaFooter } from "@/components/bilva/bilva-footer";
import { BilvaFaqPage } from "@/components/bilva/faq/bilva-faq-page";

export default function FaqRoute() {
  return (
    <main className="bilva-page">
      <BilvaNavbar />
      <BilvaFaqPage />
      <BilvaFooter showPreFooterCta={false} />
    </main>
  );
}
