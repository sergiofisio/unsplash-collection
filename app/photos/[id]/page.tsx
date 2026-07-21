import { notFound } from "next/navigation";
import { PhotoDetail } from "@/components/PhotoDetail";
import { getPhoto } from "@/lib/unsplash";

export const dynamic = "force-dynamic";

type PhotoPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PhotoPage({ params }: PhotoPageProps) {
  const { id } = await params;

  try {
    const photo = await getPhoto(id);
    return <PhotoDetail photo={photo} />;
  } catch {
    notFound();
  }
}
