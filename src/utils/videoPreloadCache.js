// Module-level RAM cache for scroll-scrubbed videos.
// Downloading once into a local Blob URL eliminates HTTP 206 range stalls
// during GSAP scroll scrubbing and makes revisit navigation instantaneous.

const blobUrlCache = new Map();
const inflightRequests = new Map();

export function getCachedVideoBlobUrlSync(url) {
  return blobUrlCache.get(url) || null;
}

export function loadCachedVideoBlobUrl(url) {
  if (blobUrlCache.has(url)) {
    return Promise.resolve(blobUrlCache.get(url));
  }

  if (inflightRequests.has(url)) {
    return inflightRequests.get(url);
  }

  const request = fetch(url, { priority: 'high' })
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to fetch video: ${res.status}`);
      return res.blob();
    })
    .then((blob) => {
      const objectUrl = URL.createObjectURL(blob);
      blobUrlCache.set(url, objectUrl);
      inflightRequests.delete(url);
      return objectUrl;
    })
    .catch(() => {
      inflightRequests.delete(url);
      return url;
    });

  inflightRequests.set(url, request);
  return request;
}
