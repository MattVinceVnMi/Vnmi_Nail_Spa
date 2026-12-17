const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dlj0wqndg';
const IMAGE_FETCH_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://vnminailspa.com'
).replace(/\/$/, '');

export default function cloudinaryLoader({ src, width, quality }) {
  const qualitySegment =
    typeof quality === 'number' && quality !== 75 ? `q_${quality}` : 'q_auto:eco';
  const transformations = `f_auto,${qualitySegment},c_limit,w_${width},dpr_auto`;

  if (!src) return src;

  if (/^https?:\/\//i.test(src)) {
    return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/fetch/${transformations}/${encodeURIComponent(src)}`;
  }

  if (src.startsWith('/')) {
    const absoluteSrc = `${IMAGE_FETCH_ORIGIN}${src}`;
    return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/fetch/${transformations}/${encodeURIComponent(absoluteSrc)}`;
  }

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformations}/${src.replace(/^\/+/, '')}`;
}

/**
 * Delivery URL for an uploaded Cloudinary video (`video/upload`, not fetch).
 * Always applied: `f_auto` (VP9/HEVC/AV1/H.264 per browser), `q_auto:eco`
 * (same bandwidth bias as the image loader) and `ac_none` (strips audio — a
 * muted background loop never needs it). `transformations` adds sizing/crop.
 */
export function cloudinaryVideoUrl(publicId, transformations = []) {
  const segment = ['f_auto', 'q_auto:eco', 'ac_none', ...transformations].join(',');
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/video/upload/${segment}/${publicId.replace(/^\/+/, '')}`;
}
