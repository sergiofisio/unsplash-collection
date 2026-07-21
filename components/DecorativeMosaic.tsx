"use client";

import Image from "next/image";
import { motion } from "motion/react";

type MosaicSide = "left" | "right";

const LEFT_IMAGES = [
  { src: "/hero-left.png", col: 1, row: 1 },
  { src: "/hero-image.png", col: 0, row: 3 },
  { src: "/hero-right.png", col: 2, row: 4 },
];

const RIGHT_IMAGES = [
  { src: "/hero-right.png", col: 1, row: 0 },
  { src: "/hero-left.png", col: 0, row: 2 },
  { src: "/hero-image.png", col: 2, row: 3 },
];

function MosaicGrid({ side }: { side: MosaicSide }) {
  const images = side === "left" ? LEFT_IMAGES : RIGHT_IMAGES;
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
        const photo = images.find((img) => img.col === col && img.row === row);

        return (
          <motion.div
            key={`${side}-${index}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.015, duration: 0.4 }}
            className={`overflow-hidden rounded-xl ${
              photo ? "shadow-sm" : "bg-tile"
            }`}
          >
            {photo ? (
              <Image
                src={photo.src}
                alt=""
                width={120}
                height={120}
                className="h-full w-full object-cover"
              />
            ) : null}
          </motion.div>
        );
      })}
    </div>
  );
}

export function DecorativeMosaic() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      <div className="absolute left-[-4%] top-1/2 w-[28%] max-w-[340px] -translate-y-1/2 opacity-90">
        <MosaicGrid side="left" />
      </div>
      <div className="absolute right-[-4%] top-1/2 w-[28%] max-w-[340px] -translate-y-1/2 opacity-90">
        <MosaicGrid side="right" />
      </div>
    </div>
  );
}
