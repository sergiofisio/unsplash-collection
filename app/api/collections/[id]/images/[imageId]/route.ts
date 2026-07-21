import { NextResponse } from "next/server";
import { removeImageFromCollection } from "@/lib/collections";

type Params = { params: Promise<{ id: string; imageId: string }> };

export async function DELETE(_request: Request, { params }: Params) {
  try {
    const { id, imageId } = await params;
    await removeImageFromCollection(id, imageId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to remove image";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
