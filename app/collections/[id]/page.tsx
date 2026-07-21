import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection } from "@/lib/collections";

export const dynamic = "force-dynamic";

type CollectionDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function CollectionDetailPage({
  params,
}: CollectionDetailPageProps) {
  const { id } = await params;
  const collection = await getCollection(id);
  if (!collection) notFound();

  const images = collection.images ?? [];

  return (
    <div className="mx-auto max-w-[1350px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mb-10 text-center sm:text-left">
        <h1 className="gradient-text text-title">{collection.name}</h1>
        <p className="mt-2 text-body text-muted">
          {collection.imageCount}{" "}
          {collection.imageCount === 1 ? "photo" : "photos"}
        </p>
      </div>

      {images.length === 0 ? (
        <div className="rounded-2xl border border-border bg-tile/40 px-6 py-16 text-center">
          <p className="text-body text-muted">
            This collection is empty. Search for photos and add them from the
            image page.
          </p>
          <Link
            href="/"
            className="mt-4 inline-block text-body font-semibold text-foreground underline"
          >
            Go search
          </Link>
        </div>
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {images.map((image) => (
            <Link
              key={image.id}
              href={`/photos/${image.unsplashId}`}
              className="mb-4 block break-inside-avoid overflow-hidden rounded-2xl bg-tile"
            >
              <Image
                src={image.url}
                alt={`${image.authorName} photo`}
                width={image.width}
                height={image.height}
                className="h-auto w-full object-cover"
                sizes="(max-width: 640px) 100vw, 25vw"
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
