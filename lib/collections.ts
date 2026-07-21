import { prisma } from "./db";
import { ensureDatabase } from "./ensure-db";
import type { CollectionDTO, CollectionImageDTO } from "./types";

function mapImage(image: {
  id: string;
  unsplashId: string;
  url: string;
  thumb: string;
  width: number;
  height: number;
  authorName: string;
  authorUsername: string;
  authorImage: string | null;
  publishedAt: string | null;
  downloadLocation: string | null;
}): CollectionImageDTO {
  return {
    id: image.id,
    unsplashId: image.unsplashId,
    url: image.url,
    thumb: image.thumb,
    width: image.width,
    height: image.height,
    authorName: image.authorName,
    authorUsername: image.authorUsername,
    authorImage: image.authorImage,
    publishedAt: image.publishedAt,
    downloadLocation: image.downloadLocation,
  };
}

export function toCollectionDTO(
  collection: {
    id: string;
    name: string;
    createdAt: Date;
    images: Parameters<typeof mapImage>[0][];
  },
  options?: { includeAllImages?: boolean; imageCount?: number },
): CollectionDTO {
  const images = collection.images.map(mapImage);
  return {
    id: collection.id,
    name: collection.name,
    createdAt: collection.createdAt.toISOString(),
    imageCount: options?.imageCount ?? images.length,
    previewImages: images.slice(0, 3),
    ...(options?.includeAllImages ? { images } : {}),
  };
}

export async function listCollections() {
  await ensureDatabase();
  const collections = await prisma.collection.findMany({
    include: {
      images: { orderBy: { id: "asc" }, take: 3 },
      _count: { select: { images: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return collections.map((collection) =>
    toCollectionDTO(collection, { imageCount: collection._count.images }),
  );
}

export async function getCollection(id: string) {
  await ensureDatabase();
  const collection = await prisma.collection.findUnique({
    where: { id },
    include: {
      images: { orderBy: { id: "asc" } },
      _count: { select: { images: true } },
    },
  });
  if (!collection) return null;
  return toCollectionDTO(collection, {
    includeAllImages: true,
    imageCount: collection._count.images,
  });
}

export async function createCollection(name: string) {
  await ensureDatabase();
  const collection = await prisma.collection.create({
    data: { name },
    include: { images: true, _count: { select: { images: true } } },
  });
  return toCollectionDTO(collection, {
    includeAllImages: true,
    imageCount: collection._count.images,
  });
}

export async function addImageToCollection(
  collectionId: string,
  image: {
    unsplashId: string;
    url: string;
    thumb: string;
    width: number;
    height: number;
    authorName: string;
    authorUsername: string;
    authorImage?: string | null;
    publishedAt?: string | null;
    downloadLocation?: string | null;
  },
) {
  await ensureDatabase();
  const created = await prisma.collectionImage.create({
    data: {
      collectionId,
      unsplashId: image.unsplashId,
      url: image.url,
      thumb: image.thumb,
      width: image.width,
      height: image.height,
      authorName: image.authorName,
      authorUsername: image.authorUsername,
      authorImage: image.authorImage ?? null,
      publishedAt: image.publishedAt ?? null,
      downloadLocation: image.downloadLocation ?? null,
    },
  });
  return mapImage(created);
}

export async function removeImageFromCollection(
  collectionId: string,
  imageId: string,
) {
  await ensureDatabase();
  await prisma.collectionImage.deleteMany({
    where: { id: imageId, collectionId },
  });
}

export async function getCollectionsForPhoto(unsplashId: string) {
  await ensureDatabase();
  const collections = await prisma.collection.findMany({
    where: { images: { some: { unsplashId } } },
    include: {
      images: { where: { unsplashId }, take: 1 },
      _count: { select: { images: true } },
    },
    orderBy: { name: "asc" },
  });

  return collections.map((collection) => ({
    id: collection.id,
    name: collection.name,
    imageCount: collection._count.images,
    membershipImageId: collection.images[0]?.id ?? null,
    previewImages: collection.images.map(mapImage),
  }));
}

export async function getCollectionsWithoutPhoto(
  unsplashId: string,
  query?: string,
) {
  await ensureDatabase();
  const collections = await prisma.collection.findMany({
    where: {
      images: { none: { unsplashId } },
      ...(query ? { name: { contains: query } } : {}),
    },
    include: {
      images: { orderBy: { id: "asc" }, take: 1 },
      _count: { select: { images: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return collections.map((collection) =>
    toCollectionDTO(collection, { imageCount: collection._count.images }),
  );
}
