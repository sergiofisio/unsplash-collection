import { NextResponse } from "next/server";
import {
  addImageToCollection,
  getCollection,
} from "@/lib/collections";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const collection = await getCollection(id);
    if (!collection) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(collection.images ?? []);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to list images";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const body = (await request.json()) as {
      unsplashId?: string;
      url?: string;
      thumb?: string;
      width?: number;
      height?: number;
      authorName?: string;
      authorUsername?: string;
      authorImage?: string | null;
      publishedAt?: string | null;
      downloadLocation?: string | null;
    };

    if (
      !body.unsplashId ||
      !body.url ||
      !body.thumb ||
      !body.width ||
      !body.height ||
      !body.authorName ||
      !body.authorUsername
    ) {
      return NextResponse.json(
        { error: "Missing required image fields" },
        { status: 400 },
      );
    }

    const image = await addImageToCollection(id, {
      unsplashId: body.unsplashId,
      url: body.url,
      thumb: body.thumb,
      width: body.width,
      height: body.height,
      authorName: body.authorName,
      authorUsername: body.authorUsername,
      authorImage: body.authorImage,
      publishedAt: body.publishedAt,
      downloadLocation: body.downloadLocation,
    });

    return NextResponse.json(image, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to add image";
    const status = message.includes("Unique constraint") ? 409 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
