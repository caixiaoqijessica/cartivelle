const DEFAULT_CLOUD_NAME = "dc8i82hvj";

export function getCloudName(): string {
  return process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? DEFAULT_CLOUD_NAME;
}

interface CloudinaryUrlOptions {
  width?: number;
  quality?: string;
}

export function cloudinaryUrl(
  publicId: string,
  { width, quality = "auto" }: CloudinaryUrlOptions = {}
): string {
  const cloud = getCloudName();
  const transforms = [
    "f_auto",
    `q_${quality}`,
    ...(width ? [`w_${width}`] : []),
  ].join(",");

  return `https://res.cloudinary.com/${cloud}/image/upload/${transforms}/${publicId}`;
}
