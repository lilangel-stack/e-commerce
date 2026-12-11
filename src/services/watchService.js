import { WATCHES } from '../data/watches';
import { COLLECTIONS } from '../data/collections';

export function formatPrice(amount) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getAllWatches() {
  return WATCHES;
}

export function getFeaturedWatches() {
  return WATCHES.filter((watch) => watch.featured);
}

export function getWatchBySlug(slug) {
  return WATCHES.find((watch) => watch.slug === slug) || null;
}

export function getWatchesByCollection(collectionSlug) {
  if (!collectionSlug || collectionSlug === 'all') return WATCHES;
  return WATCHES.filter((watch) => watch.collectionId === collectionSlug);
}

export function getRelatedWatches(currentSlug, limit = 3) {
  const current = getWatchBySlug(currentSlug);
  const others = WATCHES.filter((watch) => watch.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCollection = others.filter(
    (watch) => watch.collectionId === current.collectionId
  );
  const differentCollection = others.filter(
    (watch) => watch.collectionId !== current.collectionId
  );

  return [...sameCollection, ...differentCollection].slice(0, limit);
}

export function getAllCollections() {
  return COLLECTIONS.map((collection) => ({
    ...collection,
    count: WATCHES.filter((w) => w.collectionId === collection.slug).length,
  }));
}

export function getCollectionBySlug(slug) {
  return getAllCollections().find((c) => c.slug === slug) || null;
}

export function getMaterialOptions() {
  const materials = new Set(WATCHES.map((w) => w.materialCategory));
  return ['Todos los Materiales', ...Array.from(materials)];
}

export function filterAndSortWatches({
  collection = 'all',
  material = 'Todos los Materiales',
  query = '',
  sortBy = 'featured',
} = {}) {
  let result = [...WATCHES];

  if (collection && collection !== 'all') {
    result = result.filter((w) => w.collectionId === collection);
  }

  if (material && material !== 'Todos los Materiales') {
    result = result.filter((w) => w.materialCategory === material);
  }

  if (query && query.trim()) {
    const q = query.trim().toLowerCase();
    result = result.filter(
      (w) =>
        w.name.toLowerCase().includes(q) ||
        w.collectionName.toLowerCase().includes(q) ||
        w.material.toLowerCase().includes(q) ||
        w.movement.toLowerCase().includes(q) ||
        w.reference.toLowerCase().includes(q)
    );
  }

  switch (sortBy) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'featured':
    default:
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return result;
}

export function searchWatches(query) {
  if (!query || !query.trim()) return getFeaturedWatches().slice(0, 4);
  return filterAndSortWatches({ query });
}
