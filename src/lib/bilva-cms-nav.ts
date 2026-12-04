import type { NavPrimaryItem } from "@/data/bilva/navigation";
import { NAV_PRIMARY_ITEMS } from "@/data/bilva/navigation";

export function mergeNavPrimaryItems(
  primaryLinks?: { label: string; href: string }[] | null,
): NavPrimaryItem[] {
  if (!primaryLinks?.length) return [...NAV_PRIMARY_ITEMS];
  return NAV_PRIMARY_ITEMS.map((item) => {
    const exact = primaryLinks.find((l) => l.href === item.href);
    if (exact) return { ...item, label: exact.label, href: exact.href };
    const loose = primaryLinks.find((l) => {
      const label = l.label.toLowerCase();
      const itemLabel = item.label.toLowerCase();
      return (
        itemLabel.includes(label) ||
        label.includes(itemLabel.split(" ")[0] ?? "") ||
        item.href.startsWith(l.href) ||
        l.href.startsWith(item.href)
      );
    });
    return loose ? { ...item, label: loose.label, href: loose.href } : item;
  });
}