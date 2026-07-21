import { NextResponse } from "next/server";
import { getPhoto } from "@/lib/unsplash";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  try {
    const { id } = await params;
    const photo = await getPhoto(id);
    return NextResponse.json(photo);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch photo";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
