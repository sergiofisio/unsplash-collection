"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { UnsplashPhoto } from "@/lib/types";

type PhotoGridProps = {
  photos: UnsplashPhoto[];
};

export function PhotoGrid({ photos }: PhotoGridProps) {
  if (photos.length === 0) {
    return (
      <p className="py-20 text-center text-muted">
        No images found. Try another keyword.
      </p>
    );
  }

  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
      {photos.map((photo, index) => (
        <motion.div
          key={photo.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: Math.min(index * 0.03, 0.4), duration: 0.35 }}
          className="mb-4 break-inside-avoid"
        >
          <Link
            href={`/photos/${photo.id}`}
            className="group relative block overflow-hidden rounded-2xl bg-tile"
          >
            <Image
              src={photo.urls.regular}
              alt={photo.alt_description ?? photo.description ?? "Unsplash photo"}
              width={photo.width}
              height={photo.height}
              className="h-auto w-full object-cover transition duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
              <p className="truncate text-xs text-white">{photo.user.name}</p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
