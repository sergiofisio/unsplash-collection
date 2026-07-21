"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { AddToCollectionModal } from "@/components/AddToCollectionModal";
import { withUtm, type UnsplashPhoto } from "@/lib/types";
import { useCollectionsStore } from "@/store/collectionsStore";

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
  const memberships = useCollectionsStore((s) => s.memberships);
  const modalOpen = useCollectionsStore((s) => s.modalOpen);
  const removingId = useCollectionsStore((s) => s.removingId);
  const downloading = useCollectionsStore((s) => s.downloading);
  const setModalOpen = useCollectionsStore((s) => s.setModalOpen);
  const fetchMemberships = useCollectionsStore((s) => s.fetchMemberships);
  const removeFromCollection = useCollectionsStore(
    (s) => s.removeFromCollection,
  );
  const downloadPhoto = useCollectionsStore((s) => s.downloadPhoto);

  useEffect(() => {
    void fetchMemberships(photo.id);
  }, [fetchMemberships, photo.id]);

  const profileUrl = withUtm(`https://unsplash.com/@${photo.user.username}`);

  return (
    <div className="mx-auto grid max-w-[1350px] gap-8 px-4 py-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)] lg:gap-12 lg:px-10">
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
              className="text-body-lg font-semibold hover:underline"
            >
              {photo.user.name}
            </a>
            <p className="text-caption text-muted">
              Published on {formatDate(photo.created_at)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-body font-medium hover:bg-tile"
          >
            <Image src="/Plus.svg" alt="" width={14} height={14} className="theme-icon" />
            Add to Collection
          </button>
          <button
            type="button"
            onClick={() => void downloadPhoto(photo)}
            disabled={downloading}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-surface px-4 text-body font-medium hover:bg-tile disabled:opacity-60"
          >
            <Image src="/down-arrow.svg" alt="" width={14} height={14} className="theme-icon" />
            Download
          </button>
        </div>

        <div>
          <h2 className="mb-3 text-body font-semibold text-foreground">
            Collections
          </h2>
          {memberships.length === 0 ? (
            <p className="text-body text-muted">
              This photo is not in any collection yet.
            </p>
          ) : (
            <ul className="space-y-2">
              {memberships.map((collection) => (
                <li
                  key={collection.id}
                  className="group flex items-center gap-3 rounded-xl p-2 hover:bg-tile"
                >
                  <Link
                    href={`/collections/${collection.id}`}
                    className="flex min-w-0 flex-1 items-center gap-3"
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
                    <div className="min-w-0">
                      <p className="truncate text-body font-semibold">
                        {collection.name}
                      </p>
                      <p className="text-caption text-muted">
                        {collection.imageCount} photos
                      </p>
                    </div>
                  </Link>
                  <button
                    type="button"
                    disabled={
                      removingId === collection.id ||
                      !collection.membershipImageId
                    }
                    onClick={() => {
                      if (!collection.membershipImageId) return;
                      void removeFromCollection(
                        collection.id,
                        collection.membershipImageId,
                        photo.id,
                      );
                    }}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-caption font-medium text-muted opacity-100 hover:text-danger disabled:opacity-50 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <Image
                      src="/Remove.svg"
                      alt=""
                      width={12}
                      height={12}
                      className="theme-icon"
                    />
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="text-caption text-muted">
          Photo by{" "}
          <a
            href={profileUrl}
            className="underline"
            target="_blank"
            rel="noreferrer"
          >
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

      <AddToCollectionModal photo={photo} open={modalOpen} />
    </div>
  );
}
