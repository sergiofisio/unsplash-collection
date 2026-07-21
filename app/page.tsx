import { DecorativeMosaic } from "@/components/DecorativeMosaic";
import { SearchBar } from "@/components/SearchBar";
import { listCollections } from "@/lib/collections";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const collections = await listCollections();

  const mosaicImages = collections
    .filter((collection) => collection.previewImages[0])
    .map((collection) => ({
      src: collection.previewImages[0].thumb || collection.previewImages[0].url,
      href: `/collections/${collection.id}`,
      alt: collection.name,
    }));

  const leftPreviews = mosaicImages.filter((_, index) => index % 2 === 0).slice(0, 3);
  const rightPreviews = mosaicImages.filter((_, index) => index % 2 === 1).slice(0, 3);

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-16">
      <DecorativeMosaic
        leftPreviews={leftPreviews}
        rightPreviews={rightPreviews}
      />

      <div className="relative z-10 mx-auto w-full max-w-xl text-center">
        <h1 className="text-title text-foreground">Search</h1>
        <p className="mt-3 text-body-lg font-light text-muted">
          Search high-resolution images from Unsplash
        </p>
        <div className="mt-8">
          <SearchBar large />
        </div>
      </div>
    </section>
  );
}
