import { NextResponse } from "next/server";
import { getCollection } from "@/lib/collections";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const collection = await getCollection(id);
    if (!collection) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json(collection);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to get collection";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
