/**
 * NurseVerse V3 — supplies catalog helpers (goal 3, Phase 4).
 * Pure functions over the reference catalog in src/data/store.ts.
 * Nothing here sells anything: prices are planning references and
 * every product is not-for-sale until Ahmed approves real commerce.
 */
import { STORE_CATEGORY_DEFS, STORE_PRODUCTS } from '../data/store';
import type { StoreCategoryDef } from '../data/store';
import type { StoreProduct } from '../data/types';

export function productsInCategory(
  categoryName: string,
  products: StoreProduct[] = STORE_PRODUCTS,
): StoreProduct[] {
  return products.filter((p) => p.category === categoryName);
}

/** Real per-category product counts, keyed by category display name. */
export function categoryCounts(
  products: StoreProduct[] = STORE_PRODUCTS,
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const def of STORE_CATEGORY_DEFS) counts[def.name] = 0;
  for (const p of products) counts[p.category] = (counts[p.category] ?? 0) + 1;
  return counts;
}

export function categoryDef(categoryId: string): StoreCategoryDef | undefined {
  return STORE_CATEGORY_DEFS.find((c) => c.id === categoryId);
}

/** Case-insensitive search over EN + AR names/descriptions/categories. */
export function searchCatalog(
  query: string,
  products: StoreProduct[] = STORE_PRODUCTS,
): StoreProduct[] {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter((p) =>
    [p.name, p.nameAr, p.description, p.descriptionAr, p.category]
      .join(' ')
      .toLowerCase()
      .includes(q),
  );
}

/**
 * Catalog integrity problems (empty array = healthy). Guards the
 * honesty contract: unique ids, known categories, bilingual copy,
 * positive reference prices, and no entry pretending to be sellable.
 */
export function validateCatalog(
  products: StoreProduct[] = STORE_PRODUCTS,
  defs: StoreCategoryDef[] = STORE_CATEGORY_DEFS,
): string[] {
  const problems: string[] = [];
  const defIds = new Set(defs.map((d) => d.id));
  const defNames = new Map(defs.map((d) => [d.id, d.name]));
  const seen = new Set<string>();
  for (const def of defs) {
    if (!def.name.trim() || !def.nameAr.trim()) problems.push(`category ${def.id}: missing name`);
    if (!products.some((p) => p.categoryId === def.id)) {
      problems.push(`category ${def.id}: empty category`);
    }
  }
  for (const p of products) {
    if (seen.has(p.id)) problems.push(`${p.id}: duplicate id`);
    seen.add(p.id);
    if (!defIds.has(p.categoryId)) problems.push(`${p.id}: unknown categoryId ${p.categoryId}`);
    if (defNames.get(p.categoryId) !== p.category) {
      problems.push(`${p.id}: category name does not match categoryId`);
    }
    if (!p.name.trim() || !p.nameAr.trim()) problems.push(`${p.id}: missing bilingual name`);
    if (!p.description.trim() || !p.descriptionAr.trim()) {
      problems.push(`${p.id}: missing bilingual description`);
    }
    if (!p.unit.trim()) problems.push(`${p.id}: missing unit`);
    if (!Number.isFinite(p.referencePrice) || p.referencePrice <= 0) {
      problems.push(`${p.id}: reference price must be positive`);
    }
    if (p.priceStatus !== 'reference-not-for-sale') {
      problems.push(`${p.id}: price must stay reference-not-for-sale until selling is approved`);
    }
    if (p.availability !== 'not-for-sale') {
      problems.push(`${p.id}: availability must stay not-for-sale until selling is approved`);
    }
    // No invented social proof may creep back in as extra fields.
    const extra = p as unknown as Record<string, unknown>;
    for (const banned of ['rating', 'reviews', 'tag', 'originalPrice', 'brand', 'stock']) {
      if (banned in extra) problems.push(`${p.id}: banned fake-commerce field ${banned}`);
    }
  }
  return problems;
}
