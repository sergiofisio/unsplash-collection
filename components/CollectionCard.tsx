import Image from "next/image";
import Link from "next/link";
import type { CollectionDTO } from "@/lib/types";

type CollectionCardProps = {
  collection: CollectionDTO;
};

export function CollectionCard({ collection }: CollectionCardProps) {
  const [first, second, third] = collection.previewImages;

  return (
    <Link
      href={`/collections/${collection.id}`}
      className="group block transition hover:-translate-y-0.5"
    >
      <div className="grid aspect-[4/3] grid-cols-[1.6fr_1fr] gap-1.5 overflow-hidden rounded-2xl">
        <div className="relative bg-tile">
          {first ? (
            <Image
              src={first.url}
              alt=""
              fill
              className="object-cover transition duration-300 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 60vw, 280px"
            />
          ) : null}
        </div>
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
      </div>
      <div className="mt-3">
        <h3 className="text-lg font-bold">{collection.name}</h3>
        <p className="text-sm text-muted">
          {collection.imageCount}{" "}
          {collection.imageCount === 1 ? "photo" : "photos"}
        </p>
      </div>
    </Link>
  );
}
