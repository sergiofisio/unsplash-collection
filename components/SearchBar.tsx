"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type SearchBarProps = {
  initialQuery?: string;
  className?: string;
  large?: boolean;
};

export function SearchBar({
  initialQuery = "",
  className = "",
  large = false,
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`relative w-full ${className}`}
      role="search"
    >
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter your keywords..."
        aria-label="Search Unsplash images"
        className={`w-full rounded-full border border-border bg-surface text-foreground placeholder:text-muted outline-none transition focus:border-foreground/25 focus:ring-2 focus:ring-foreground/10 ${
          large
            ? "h-14 px-6 pr-14 text-body-lg shadow-sm sm:h-16"
            : "h-12 px-5 pr-12 text-body"
        }`}
      />
      <button
        type="submit"
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-60 transition hover:opacity-100"
        aria-label="Submit search"
      >
        <Image src="/Search.svg" alt="" width={20} height={20} className="theme-icon" />
      </button>
    </form>
  );
}
