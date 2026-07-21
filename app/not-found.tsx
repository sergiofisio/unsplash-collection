import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-bold">Not found</h1>
      <p className="text-muted">The page or resource you requested does not exist.</p>
      <Link
        href="/"
        className="rounded-xl bg-foreground px-4 py-2 text-sm font-semibold text-background"
      >
        Go home
      </Link>
    </div>
  );
}
