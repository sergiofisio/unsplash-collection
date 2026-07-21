import { NextResponse } from "next/server";
import { createCollection, listCollections } from "@/lib/collections";

export async function GET() {
  try {
    const collections = await listCollections();
    return NextResponse.json(collections);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to list collections";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { name?: string };
    const name = body.name?.trim();
    if (!name) {
      return NextResponse.json({ error: "name is required" }, { status: 400 });
    }

    const collection = await createCollection(name);
    return NextResponse.json(collection, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create collection";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
