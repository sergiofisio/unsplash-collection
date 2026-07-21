import type { UnsplashPhoto, UnsplashSearchResponse } from "./types";

const UNSPLASH_API = "https://api.unsplash.com";

function getAccessKey() {
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) {
    throw new Error(
      "Missing UNSPLASH_ACCESS_KEY. Add it to .env.local (see .env.example).",
    );
  }
  return key;
}

async function unsplashFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${UNSPLASH_API}${path}`, {
    headers: {
      Authorization: `Client-ID ${getAccessKey()}`,
      "Accept-Version": "v1",
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Unsplash API error ${res.status}: ${body}`);
  }

  return res.json() as Promise<T>;
}

export async function searchPhotos(query: string, page = 1, perPage = 30) {
  const params = new URLSearchParams({
    query,
    page: String(page),
    per_page: String(perPage),
  });
  return unsplashFetch<UnsplashSearchResponse>(`/search/photos?${params}`);
}

export async function getPhoto(id: string) {
  return unsplashFetch<UnsplashPhoto>(`/photos/${id}`);
}

export async function triggerDownload(downloadLocation: string) {
  const url = new URL(downloadLocation);
  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Client-ID ${getAccessKey()}`,
      "Accept-Version": "v1",
    },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Download trigger failed ${res.status}: ${body}`);
  }

  return res.json() as Promise<{ url: string }>;
}
