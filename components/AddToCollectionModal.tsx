"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { UnsplashPhoto } from "@/lib/types";
import { useCollectionsStore } from "@/store/collectionsStore";

type AddToCollectionModalProps = {
  open: boolean;
  photo: UnsplashPhoto;
};

export function AddToCollectionModal({
  open,
  photo,
}: AddToCollectionModalProps) {
  const [query, setQuery] = useState("");
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);

  const collections = useCollectionsStore((s) => s.availableCollections);
  const loading = useCollectionsStore((s) => s.availableLoading);
  const addingId = useCollectionsStore((s) => s.addingId);
  const error = useCollectionsStore((s) => s.error);
  const setModalOpen = useCollectionsStore((s) => s.setModalOpen);
  const fetchAvailable = useCollectionsStore((s) => s.fetchAvailable);
  const addToCollection = useCollectionsStore((s) => s.addToCollection);
  const createCollection = useCollectionsStore((s) => s.createCollection);
  const clearError = useCollectionsStore((s) => s.clearError);

  useEffect(() => {
    if (!open) return;
    const timeout = setTimeout(() => {
      void fetchAvailable(photo.id, query);
    }, 200);
    return () => clearTimeout(timeout);
  }, [open, photo.id, query, fetchAvailable]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setNewName("");
      clearError();
    }
  }, [open, clearError]);

  async function createAndAdd(event: FormEvent) {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    setCreating(true);
    try {
      const created = await createCollection(name);
      if (!created) return;
      await addToCollection(created.id, photo);
      setNewName("");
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
          onClick={() => setModalOpen(false)}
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
                onClick={() => setModalOpen(false)}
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

              {error ? <p className="text-sm text-danger">{error}</p> : null}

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
                        onClick={() => void addToCollection(collection.id, photo)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-tile disabled:opacity-50"
                      >
                        <Image src="/Plus.svg" alt="" width={12} height={12} />
                        Add to Collection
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
