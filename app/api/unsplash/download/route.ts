import { NextResponse } from "next/server";
import { triggerDownload } from "@/lib/unsplash";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { downloadLocation?: string };
    if (!body.downloadLocation) {
      return NextResponse.json(
        { error: "downloadLocation is required" },
        { status: 400 },
      );
    }

    const data = await triggerDownload(body.downloadLocation);
    return NextResponse.json(data);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to trigger download";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
