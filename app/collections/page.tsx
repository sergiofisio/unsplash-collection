import { CollectionCard } from "@/components/CollectionCard";
import { listCollections } from "@/lib/collections";

export const dynamic = "force-dynamic";

export default async function CollectionsPage() {
  const collections = await listCollections();

  return (
    <div className="mx-auto max-w-[1350px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mb-10 max-w-2xl">
        <h1 className="gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl">
          Collections
        </h1>
        <p className="mt-3 text-muted">
          Explore the world through collections of beautiful photos free to use
          under the Unsplash License.
        </p>
      </div>

      {collections.length === 0 ? (
        <p className="text-muted">
          No collections yet. Open a photo and add it to a new collection.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      )}
    </div>
  );
}
