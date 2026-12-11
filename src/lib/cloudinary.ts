export interface CloudinaryImageOptions {
  width?: number;
  height?: number;
  crop?: "fill" | "limit" | "fit" | "thumb";
  quality?: string;
  format?: string;
}

const UPLOAD_MARKER = "/image/upload/";

/**
 * Rewrites a Cloudinary delivery URL to request a resized, auto-formatted,
 * auto-compressed variant (e.g. 500x500 WebP/AVIF) instead of the full-resolution original.
 * Non-Cloudinary URLs are returned unchanged.
 */
export function getOptimizedCloudinaryUrl(
  url: string,
  options: CloudinaryImageOptions = {},
): string {
  if (!url || typeof url !== "string") return "";

  const markerIndex = url.indexOf(UPLOAD_MARKER);
  if (markerIndex === -1 || !url.includes("res.cloudinary.com")) {
    return url;
  }

  const {
    width = 500,
    height = 500,
    crop = "fill",
    quality = "auto",
    format = "auto",
  } = options;

  const prefix = url.slice(0, markerIndex + UPLOAD_MARKER.length);
  const rest = url.slice(markerIndex + UPLOAD_MARKER.length);

  // Skip if URL already carries explicit Cloudinary transformation directives
  const firstSegment = rest.split("/")[0] || "";
  const hasExistingTransforms =
    firstSegment.length > 0 &&
    !/^v\d+$/.test(firstSegment) &&
    /(^|,)(w_|h_|c_|q_|f_)/.test(firstSegment);

  if (hasExistingTransforms) {
    return url;
  }

  const transforms = [
    `w_${width}`,
    height ? `h_${height}` : null,
    `c_${crop}`,
    `q_${quality}`,
    `f_${format}`,
  ]
    .filter(Boolean)
    .join(",");

  return `${prefix}${transforms}/${rest}`;
}

