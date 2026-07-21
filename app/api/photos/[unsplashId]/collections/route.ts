import { NextResponse } from "next/server";
import {
  getCollectionsForPhoto,
  getCollectionsWithoutPhoto,
} from "@/lib/collections";

type Params = { params: Promise<{ unsplashId: string }> };

export async function GET(request: Request, { params }: Params) {
  try {
    const { unsplashId } = await params;
    const { searchParams } = new URL(request.url);
    const mode = searchParams.get("mode") ?? "member";
    const query = searchParams.get("q")?.trim();

    if (mode === "available") {
      const collections = await getCollectionsWithoutPhoto(unsplashId, query);
      return NextResponse.json(collections);
    }

    const collections = await getCollectionsForPhoto(unsplashId);
    return NextResponse.json(collections);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch collections";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
