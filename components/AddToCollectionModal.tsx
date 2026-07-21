"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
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

  const collections = useCollectionsStore((s) => s.availableCollections);
  const loading = useCollectionsStore((s) => s.availableLoading);
  const addingId = useCollectionsStore((s) => s.addingId);
  const error = useCollectionsStore((s) => s.error);
  const setModalOpen = useCollectionsStore((s) => s.setModalOpen);
  const fetchAvailable = useCollectionsStore((s) => s.fetchAvailable);
  const addToCollection = useCollectionsStore((s) => s.addToCollection);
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
      clearError();
    }
  }, [open, clearError]);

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
            aria-labelledby="add-to-collections-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-md overflow-hidden rounded-2xl bg-surface shadow-xl"
          >
            <div className="space-y-4 p-5">
              <h2
                id="add-to-collections-title"
                className="text-lg font-semibold"
              >
                Add to Collections
              </h2>

              <div className="relative">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search collections..."
                  className="h-11 w-full rounded-xl border border-border px-4 pr-10 text-body outline-none focus:border-foreground/30 focus:ring-2 focus:ring-foreground/10"
                />
                <Image
                  src="/Search.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 opacity-50 theme-icon"
                />
              </div>

              {!loading && collections.length > 0 ? (
                <p className="text-caption text-muted">
                  {collections.length}{" "}
                  {collections.length === 1 ? "match" : "matches"}
                </p>
              ) : null}

              {error ? <p className="text-caption text-danger">{error}</p> : null}

              <div className="max-h-72 space-y-1 overflow-y-auto">
                {loading ? (
                  <p className="py-6 text-center text-body text-muted">
                    Loading...
                  </p>
                ) : collections.length === 0 ? (
                  <p className="py-6 text-center text-body text-muted">
                    No available collections. Create one on the Collections
                    page.
                  </p>
                ) : (
                  collections.map((collection) => (
                    <div
                      key={collection.id}
                      className="group flex items-center gap-3 rounded-xl p-2 hover:bg-tile"
                    >
                      <div className="h-12 w-12 overflow-hidden rounded-lg bg-border">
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
                        <p className="truncate text-body font-semibold">
                          {collection.name}
                        </p>
                        <p className="text-caption text-muted">
                          {collection.imageCount}{" "}
                          {collection.imageCount === 1 ? "photo" : "photos"}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={addingId === collection.id}
                        onClick={() =>
                          void addToCollection(collection.id, photo)
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-3 py-2 text-caption font-semibold opacity-100 hover:bg-tile disabled:opacity-50 sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Image src="/Plus.svg" alt="" width={12} height={12} className="theme-icon" />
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
