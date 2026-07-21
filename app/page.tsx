import { DecorativeMosaic } from "@/components/DecorativeMosaic";
import { SearchBar } from "@/components/SearchBar";

export default function HomePage() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-16">
      <DecorativeMosaic />

      <div className="relative z-10 mx-auto w-full max-w-xl text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Search
        </h1>
        <p className="mt-3 text-base text-muted sm:text-lg">
          Search high-resolution images from Unsplash
        </p>
        <div className="mt-8">
          <SearchBar large />
        </div>
      </div>
    </section>
  );
}
