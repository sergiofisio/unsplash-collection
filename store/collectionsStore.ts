import { create } from "zustand";
import type { CollectionDTO, UnsplashPhoto } from "@/lib/types";

export type CollectionMembership = {
  id: string;
  name: string;
  imageCount: number;
  membershipImageId: string | null;
  previewImages: { thumb: string }[];
};

type CollectionsState = {
  memberships: CollectionMembership[];
  availableCollections: CollectionDTO[];
  modalOpen: boolean;
  membershipsLoading: boolean;
  availableLoading: boolean;
  removingId: string | null;
  addingId: string | null;
  downloading: boolean;
  error: string | null;

  setModalOpen: (open: boolean) => void;
  clearError: () => void;
  fetchMemberships: (unsplashId: string) => Promise<void>;
  fetchAvailable: (unsplashId: string, query?: string) => Promise<void>;
  addToCollection: (
    collectionId: string,
    photo: UnsplashPhoto,
  ) => Promise<boolean>;
  createCollection: (name: string) => Promise<CollectionDTO | null>;
  removeFromCollection: (
    collectionId: string,
    imageId: string,
    unsplashId: string,
  ) => Promise<void>;
  downloadPhoto: (photo: UnsplashPhoto) => Promise<void>;
};

export const useCollectionsStore = create<CollectionsState>((set, get) => ({
  memberships: [],
  availableCollections: [],
  modalOpen: false,
  membershipsLoading: false,
  availableLoading: false,
  removingId: null,
  addingId: null,
  downloading: false,
  error: null,

  setModalOpen: (open) => set({ modalOpen: open, error: null }),
  clearError: () => set({ error: null }),

  fetchMemberships: async (unsplashId) => {
    set({ membershipsLoading: true, error: null });
    try {
      const res = await fetch(
        `/api/photos/${unsplashId}/collections?mode=member`,
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to load memberships");
      set({ memberships: data });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Failed to load memberships",
      });
    } finally {
      set({ membershipsLoading: false });
    }
  },

  fetchAvailable: async (unsplashId, query) => {
    set({ availableLoading: true, error: null });
    try {
      const params = new URLSearchParams({ mode: "available" });
      if (query?.trim()) params.set("q", query.trim());
      const res = await fetch(
        `/api/photos/${unsplashId}/collections?${params}`,
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to load collections");
      set({ availableCollections: data });
    } catch (err) {
      set({
        error:
          err instanceof Error ? err.message : "Failed to load collections",
      });
    } finally {
      set({ availableLoading: false });
    }
  },

  addToCollection: async (collectionId, photo) => {
    set({ addingId: collectionId, error: null });
    try {
      const res = await fetch(`/api/collections/${collectionId}/images`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          unsplashId: photo.id,
          url: photo.urls.regular,
          thumb: photo.urls.thumb,
          width: photo.width,
          height: photo.height,
          authorName: photo.user.name,
          authorUsername: photo.user.username,
          authorImage: photo.user.profile_image?.medium ?? null,
          publishedAt: photo.created_at,
          downloadLocation: photo.links.download_location,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to add");

      set((state) => ({
        availableCollections: state.availableCollections.filter(
          (c) => c.id !== collectionId,
        ),
      }));
      await get().fetchMemberships(photo.id);
      return true;
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Failed to add",
      });
      return false;
    } finally {
      set({ addingId: null });
    }
  },

  createCollection: async (name) => {
    set({ error: null });
    try {
      const res = await fetch("/api/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to create");
      return data as CollectionDTO;
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Failed to create",
      });
      return null;
    }
  },

  removeFromCollection: async (collectionId, imageId, unsplashId) => {
    set({ removingId: collectionId, error: null });
    try {
      const res = await fetch(
        `/api/collections/${collectionId}/images/${imageId}`,
        { method: "DELETE" },
      );
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to remove");
      }
      await get().fetchMemberships(unsplashId);
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Failed to remove",
      });
    } finally {
      set({ removingId: null });
    }
  },

  downloadPhoto: async (photo) => {
    set({ downloading: true, error: null });
    try {
      const res = await fetch("/api/unsplash/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          downloadLocation: photo.links.download_location,
        }),
      });
      const data = await res.json();
      const url = res.ok && data.url ? data.url : photo.urls.full;
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Download failed",
      });
      window.open(photo.urls.full, "_blank", "noopener,noreferrer");
    } finally {
      set({ downloading: false });
    }
  },
}));
