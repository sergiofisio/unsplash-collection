import { CollectionsGrid } from "@/components/CollectionsGrid";
import { listCollections } from "@/lib/collections";

export const dynamic = "force-dynamic";

export default async function CollectionsPage() {
  const collections = await listCollections();

  return (
    <div className="mx-auto max-w-[1350px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mb-10 max-w-2xl">
        <h1 className="gradient-text text-title">Collections</h1>
        <p className="mt-3 text-body-lg font-light text-muted">
          Explore the world through collections of beautiful photos free to use
          under the Unsplash License.
        </p>
      </div>

      <CollectionsGrid collections={collections} />
    </div>
  );
}
