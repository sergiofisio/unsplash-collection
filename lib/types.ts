export const UTM = "utm_source=unsplash_box&utm_medium=referral";

export function withUtm(url: string) {
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}${UTM}`;
}

export type UnsplashUser = {
  name: string;
  username: string;
  profile_image?: { small?: string; medium?: string };
};

export type UnsplashPhoto = {
  id: string;
  created_at: string;
  width: number;
  height: number;
  description: string | null;
  alt_description: string | null;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
  };
  links: {
    html: string;
    download: string;
    download_location: string;
  };
  user: UnsplashUser;
};

export type UnsplashSearchResponse = {
  total: number;
  total_pages: number;
  results: UnsplashPhoto[];
};

export type CollectionImageDTO = {
  id: string;
  unsplashId: string;
  url: string;
  thumb: string;
  width: number;
  height: number;
  authorName: string;
  authorUsername: string;
  authorImage: string | null;
  publishedAt: string | null;
  downloadLocation: string | null;
};

export type CollectionDTO = {
  id: string;
  name: string;
  createdAt: string;
  imageCount: number;
  previewImages: CollectionImageDTO[];
  images?: CollectionImageDTO[];
};
