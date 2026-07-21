import { DecorativeMosaic } from "@/components/DecorativeMosaic";
import { SearchBar } from "@/components/SearchBar";

export default function HomePage() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-16">
      <DecorativeMosaic />

      <div className="relative z-10 mx-auto w-full max-w-[560px] text-center">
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
