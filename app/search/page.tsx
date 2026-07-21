import { SearchBar } from "@/components/SearchBar";
import { PhotoGrid } from "@/components/PhotoGrid";
import { searchPhotos } from "@/lib/unsplash";
import type { UnsplashPhoto } from "@/lib/types";

export const dynamic = "force-dynamic";

type SearchPageProps = {
  searchParams: Promise<{ q?: string; page?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = params.q?.trim() ?? "";
  const page = Number(params.page ?? "1") || 1;

  let photos: UnsplashPhoto[] = [];
  let error: string | null = null;
  let totalPages = 0;

  if (query) {
    try {
      const data = await searchPhotos(query, page);
      photos = data.results;
      totalPages = data.total_pages;
    } catch (err) {
      error = err instanceof Error ? err.message : "Failed to load results";
    }
  }

  return (
    <div>
      <div className="search-hero-band">
        <div className="mx-auto max-w-[1350px] px-4 py-10 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-2xl">
            <SearchBar initialQuery={query} />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1350px] px-4 py-8 sm:px-6 lg:px-10">
        {!query ? (
          <p className="text-center text-body text-muted">
            Enter a keyword and press Enter to search.
          </p>
        ) : error ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-border bg-tile/50 p-6 text-center">
            <p className="font-semibold text-foreground">Could not load images</p>
            <p className="mt-2 text-caption text-muted">{error}</p>
          </div>
        ) : (
          <>
            <PhotoGrid photos={photos} />
            {totalPages > 1 ? (
              <div className="mt-10 flex justify-center gap-3">
                {page > 1 ? (
                  <a
                    href={`/search?q=${encodeURIComponent(query)}&page=${page - 1}`}
                    className="rounded-lg border border-border px-4 py-2 text-body hover:bg-tile"
                  >
                    Previous
                  </a>
                ) : null}
                <span className="flex items-center text-caption text-muted">
                  Page {page} of {totalPages}
                </span>
                {page < totalPages ? (
                  <a
                    href={`/search?q=${encodeURIComponent(query)}&page=${page + 1}`}
                    className="rounded-lg border border-border px-4 py-2 text-body hover:bg-tile"
                  >
                    Next
                  </a>
                ) : null}
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
