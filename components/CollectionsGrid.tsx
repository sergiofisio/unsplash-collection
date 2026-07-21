"use client";

import Image from "next/image";
import { useState } from "react";
import { CollectionCard } from "@/components/CollectionCard";
import { AddCollectionModal } from "@/components/AddCollectionModal";
import type { CollectionDTO } from "@/lib/types";

type CollectionsGridProps = {
  collections: CollectionDTO[];
};

export function CollectionsGrid({ collections }: CollectionsGridProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection) => (
          <CollectionCard key={collection.id} collection={collection} />
        ))}

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-2xl bg-tile text-muted transition hover:bg-border"
        >
          <Image src="/Plus.svg" alt="" width={24} height={24} className="theme-icon" />
          <span className="text-body font-medium">Add new collection</span>
        </button>
      </div>

      <AddCollectionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
