"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  {
    href: "/",
    label: "Home",
    match: (path: string) =>
      path === "/" || path.startsWith("/search") || path.startsWith("/photos"),
  },
  {
    href: "/collections",
    label: "Collections",
    match: (path: string) => path.startsWith("/collections"),
  },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1350px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link href="/" aria-label="UnsplashBox home">
          <Image
            src="/Logo.svg"
            alt="UnsplashBox"
            width={118}
            height={24}
            priority
            className="logo-invert"
          />
        </Link>

        <div className="flex items-center gap-2">
          <nav className="flex items-center gap-2">
            {links.map((link) => {
              const active = link.match(pathname);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-4 py-2 text-body transition-colors ${
                    active
                      ? "bg-nav-active text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
