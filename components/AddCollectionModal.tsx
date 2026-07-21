"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";

type AddCollectionModalProps = {
  open: boolean;
  onClose: () => void;
};

export function AddCollectionModal({ open, onClose }: AddCollectionModalProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;

    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to create");
      setName("");
      onClose();
      router.refresh();
      router.push(`/collections/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create");
    } finally {
      setSaving(false);
    }
  }

  function handleClose() {
    setName("");
    setError(null);
    onClose();
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            role="dialog"
            aria-modal
            aria-labelledby="add-collection-title"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-surface p-6 shadow-xl"
          >
            <h2 id="add-collection-title" className="text-lg font-semibold">
              Add Collection
            </h2>

            <form onSubmit={onSubmit} className="mt-5 space-y-5">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Collection name"
                autoFocus
                className="h-11 w-full rounded-xl border border-border px-4 text-body outline-none focus:border-foreground/30 focus:ring-2 focus:ring-foreground/10"
              />

              {error ? <p className="text-caption text-danger">{error}</p> : null}

              <div className="flex items-center justify-end gap-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="text-body text-muted hover:text-foreground"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || !name.trim()}
                  className="rounded-lg bg-nav-active px-5 py-2.5 text-body font-semibold text-foreground disabled:opacity-50"
                >
                  Save
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
