"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

export type MosaicPreview = {
  src: string;
  href?: string;
  alt?: string;
};

type MosaicSide = "left" | "right";

const LEFT_SLOTS = [
  { col: 1, row: 1 },
  { col: 0, row: 3 },
  { col: 2, row: 4 },
];

const RIGHT_SLOTS = [
  { col: 1, row: 0 },
  { col: 0, row: 2 },
  { col: 2, row: 3 },
];

const FALLBACK_LEFT = ["/hero-left.png", "/hero-image.png", "/hero-right.png"];
const FALLBACK_RIGHT = ["/hero-right.png", "/hero-left.png", "/hero-image.png"];

type MosaicGridProps = {
  side: MosaicSide;
  previews: MosaicPreview[];
};

function MosaicGrid({ side, previews }: MosaicGridProps) {
  const slots = side === "left" ? LEFT_SLOTS : RIGHT_SLOTS;
  const fallbacks = side === "left" ? FALLBACK_LEFT : FALLBACK_RIGHT;
  const cols = 4;
  const rows = 6;
  const tiles = Array.from({ length: cols * rows }, (_, i) => i);

  return (
    <div
      className="grid gap-3"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${rows}, 4.5rem)`,
      }}
    >
      {tiles.map((index) => {
        const col = index % cols;
        const row = Math.floor(index / cols);
        const slotIndex = slots.findIndex(
          (slot) => slot.col === col && slot.row === row,
        );
        const preview =
          slotIndex >= 0
            ? previews[slotIndex] ?? {
                src: fallbacks[slotIndex] ?? fallbacks[0],
              }
            : null;

        const tile = (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.015, duration: 0.4 }}
            className={`h-full w-full overflow-hidden rounded-xl ${
              preview ? "shadow-sm" : "bg-tile"
            }`}
          >
            {preview ? (
              <Image
                src={preview.src}
                alt={preview.alt ?? ""}
                width={120}
                height={120}
                className="h-full w-full object-cover"
              />
            ) : null}
          </motion.div>
        );

        if (preview?.href) {
          return (
            <Link
              key={`${side}-${index}`}
              href={preview.href}
              className="block transition hover:opacity-90"
              aria-label={preview.alt ?? "Open collection"}
            >
              {tile}
            </Link>
          );
        }

        return <div key={`${side}-${index}`}>{tile}</div>;
      })}
    </div>
  );
}

type DecorativeMosaicProps = {
  leftPreviews?: MosaicPreview[];
  rightPreviews?: MosaicPreview[];
};

export function DecorativeMosaic({
  leftPreviews = [],
  rightPreviews = [],
}: DecorativeMosaicProps) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
      <div className="pointer-events-auto absolute left-[-4%] top-1/2 w-[28%] max-w-[340px] -translate-y-1/2 opacity-90">
        <MosaicGrid side="left" previews={leftPreviews} />
      </div>
      <div className="pointer-events-auto absolute right-[-4%] top-1/2 w-[28%] max-w-[340px] -translate-y-1/2 opacity-90">
        <MosaicGrid side="right" previews={rightPreviews} />
      </div>
    </div>
  );
}
