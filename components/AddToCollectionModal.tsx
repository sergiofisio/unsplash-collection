"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { CollectionDTO, UnsplashPhoto } from "@/lib/types";

type AddToCollectionModalProps = {
  open: boolean;
  onClose: () => void;
  photo: UnsplashPhoto;
  onAdded: () => void;
};

export function AddToCollectionModal({
  open,
  onClose,
  photo,
  onAdded,
}: AddToCollectionModalProps) {
  const [query, setQuery] = useState("");
  const [collections, setCollections] = useState<CollectionDTO[]>([]);
  const [loading, setLoading] = useState(false);
  const [addingId, setAddingId] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;

    const controller = new AbortController();
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({ mode: "available" });
        if (query.trim()) params.set("q", query.trim());
        const res = await fetch(
          `/api/photos/${photo.id}/collections?${params}`,
          { signal: controller.signal },
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Failed to load");
        setCollections(data);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError(err instanceof Error ? err.message : "Failed to load");
      } finally {
        setLoading(false);
      }
    }

    const timeout = setTimeout(load, 200);
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [open, photo.id, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setNewName("");
      setError(null);
    }
  }, [open]);

  async function addToCollection(collectionId: string) {
    setAddingId(collectionId);
    setError(null);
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
      setCollections((prev) => prev.filter((c) => c.id !== collectionId));
      onAdded();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add");
    } finally {
      setAddingId(null);
    }
  }

  async function createAndAdd(event: FormEvent) {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    setCreating(true);
    setError(null);
    try {
      const createRes = await fetch("/api/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const created = await createRes.json();
      if (!createRes.ok) throw new Error(created.error ?? "Failed to create");
      await addToCollection(created.id);
      setNewName("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create");
    } finally {
      setCreating(false);
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="add-collection-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 id="add-collection-title" className="text-lg font-bold">
                Add to Collections
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-2 py-1 text-muted hover:bg-tile hover:text-foreground"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="relative">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search collections..."
                  className="h-11 w-full rounded-xl border border-border px-4 pr-10 text-sm outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
                />
                <Image
                  src="/Search.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 opacity-50"
                />
              </div>

              <form onSubmit={createAndAdd} className="flex gap-2">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="New collection name"
                  className="h-11 flex-1 rounded-xl border border-border px-4 text-sm outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/15"
                />
                <button
                  type="submit"
                  disabled={creating || !newName.trim()}
                  className="rounded-xl bg-primary px-4 text-sm font-semibold text-white disabled:opacity-50"
                >
                  Create
                </button>
              </form>

              {error ? (
                <p className="text-sm text-danger">{error}</p>
              ) : null}

              <div className="max-h-72 space-y-2 overflow-y-auto">
                {loading ? (
                  <p className="py-6 text-center text-sm text-muted">Loading...</p>
                ) : collections.length === 0 ? (
                  <p className="py-6 text-center text-sm text-muted">
                    No available collections. Create one above.
                  </p>
                ) : (
                  collections.map((collection) => (
                    <div
                      key={collection.id}
                      className="flex items-center gap-3 rounded-xl border border-border p-2"
                    >
                      <div className="h-12 w-12 overflow-hidden rounded-lg bg-tile">
                        {collection.previewImages[0] ? (
                          <Image
                            src={collection.previewImages[0].thumb}
                            alt=""
                            width={48}
                            height={48}
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {collection.name}
                        </p>
                        <p className="text-xs text-muted">
                          {collection.imageCount}{" "}
                          {collection.imageCount === 1 ? "photo" : "photos"}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={addingId === collection.id}
                        onClick={() => addToCollection(collection.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-tile disabled:opacity-50"
                      >
                        <Image src="/Plus.svg" alt="" width={12} height={12} />
                        Add
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
