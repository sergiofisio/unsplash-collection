import Image from "next/image";
import Link from "next/link";
import type { CollectionDTO } from "@/lib/types";

type CollectionCardProps = {
  collection: CollectionDTO;
};

export function CollectionCard({ collection }: CollectionCardProps) {
  const [first, second, third] = collection.previewImages;
  const hasSide = Boolean(second || third);

  return (
    <Link href={`/collections/${collection.id}`} className="group block">
      <div
        className={`overflow-hidden rounded-2xl ${
          hasSide
            ? "grid aspect-[4/3] grid-cols-[1.7fr_1fr] gap-1.5"
            : "aspect-[4/3]"
        }`}
      >
        <div className="relative h-full min-h-[140px] bg-tile">
          {first ? (
            <Image
              src={first.url}
              alt=""
              fill
              className="object-cover transition duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 70vw, 320px"
            />
          ) : null}
        </div>

        {hasSide ? (
          <div className="grid grid-rows-2 gap-1.5">
            <div className="relative bg-tile">
              {second ? (
                <Image
                  src={second.url}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="140px"
                />
              ) : null}
            </div>
            <div className="relative bg-tile">
              {third ? (
                <Image
                  src={third.url}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="140px"
                />
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-3">
        <h3 className="text-body-lg font-semibold text-foreground">
          {collection.name}
        </h3>
        <p className="mt-0.5 text-caption text-muted">
          {collection.imageCount}{" "}
          {collection.imageCount === 1 ? "photo" : "photos"}
        </p>
      </div>
    </Link>
  );
}
