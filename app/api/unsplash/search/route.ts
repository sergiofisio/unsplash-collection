import { NextResponse } from "next/server";
import { searchPhotos } from "@/lib/unsplash";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("query")?.trim();
    const page = Number(searchParams.get("page") ?? "1") || 1;

    if (!query) {
      return NextResponse.json(
        { error: "Query parameter is required" },
        { status: 400 },
      );
    }

    const data = await searchPhotos(query, page);
    return NextResponse.json(data);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to search photos";
    const status = message.includes("UNSPLASH_ACCESS_KEY") ? 500 : 502;
    return NextResponse.json({ error: message }, { status });
  }
}
