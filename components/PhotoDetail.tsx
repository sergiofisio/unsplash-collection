"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AddToCollectionModal } from "@/components/AddToCollectionModal";
import { withUtm, type UnsplashPhoto } from "@/lib/types";

type Membership = {
  id: string;
  name: string;
  imageCount: number;
  membershipImageId: string | null;
  previewImages: { thumb: string }[];
};

type PhotoDetailProps = {
  photo: UnsplashPhoto;
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(iso));
}

export function PhotoDetail({ photo }: PhotoDetailProps) {
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  const loadMemberships = useCallback(async () => {
    const res = await fetch(`/api/photos/${photo.id}/collections?mode=member`);
    if (!res.ok) return;
    const data = await res.json();
    setMemberships(data);
  }, [photo.id]);

  useEffect(() => {
    void loadMemberships();
  }, [loadMemberships]);

  async function handleDownload() {
    setDownloading(true);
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
    } finally {
      setDownloading(false);
    }
  }

  async function handleRemove(collectionId: string, imageId: string | null) {
    if (!imageId) return;
    setRemovingId(collectionId);
    try {
      await fetch(`/api/collections/${collectionId}/images/${imageId}`, {
        method: "DELETE",
      });
      await loadMemberships();
    } finally {
      setRemovingId(null);
    }
  }

  const profileUrl = withUtm(
    `https://unsplash.com/@${photo.user.username}`,
  );

  return (
    <div className="mx-auto grid max-w-[1350px] gap-8 px-4 py-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)] lg:gap-12 lg:px-10">
      <div className="overflow-hidden rounded-2xl bg-tile">
        <Image
          src={photo.urls.regular}
          alt={photo.alt_description ?? photo.description ?? "Photo"}
          width={photo.width}
          height={photo.height}
          className="h-auto w-full object-contain"
          priority
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
      </div>

      <aside className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          {photo.user.profile_image?.medium ? (
            <Image
              src={photo.user.profile_image.medium}
              alt=""
              width={48}
              height={48}
              className="rounded-full"
            />
          ) : (
            <div className="h-12 w-12 rounded-full bg-tile" />
          )}
          <div>
            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold hover:underline"
            >
              {photo.user.name}
            </a>
            <p className="text-sm text-muted">{formatDate(photo.created_at)}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold hover:bg-tile"
          >
            <Image src="/Plus.svg" alt="" width={14} height={14} />
            Add to Collection
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:brightness-105 disabled:opacity-60"
          >
            <Image
              src="/down-arrow.svg"
              alt=""
              width={14}
              height={14}
              className="brightness-0 invert"
            />
            Download
          </button>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-muted">
            Collections
          </h2>
          {memberships.length === 0 ? (
            <p className="text-sm text-muted">
              This photo is not in any collection yet.
            </p>
          ) : (
            <ul className="space-y-3">
              {memberships.map((collection) => (
                <li
                  key={collection.id}
                  className="flex items-center gap-3 rounded-xl border border-border p-2"
                >
                  <Link
                    href={`/collections/${collection.id}`}
                    className="flex min-w-0 flex-1 items-center gap-3"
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
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {collection.name}
                      </p>
                      <p className="text-xs text-muted">
                        {collection.imageCount} photos
                      </p>
                    </div>
                  </Link>
                  <button
                    type="button"
                    disabled={removingId === collection.id}
                    onClick={() =>
                      handleRemove(collection.id, collection.membershipImageId)
                    }
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-danger hover:bg-red-50 disabled:opacity-50"
                  >
                    <Image src="/Remove.svg" alt="" width={12} height={12} />
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="text-xs text-muted">
          Photo by{" "}
          <a href={profileUrl} className="underline" target="_blank" rel="noreferrer">
            {photo.user.name}
          </a>{" "}
          on{" "}
          <a
            href={withUtm("https://unsplash.com")}
            className="underline"
            target="_blank"
            rel="noreferrer"
          >
            Unsplash
          </a>
        </p>
      </aside>

      <AddToCollectionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        photo={photo}
        onAdded={() => {
          void loadMemberships();
        }}
      />
    </div>
  );
}
