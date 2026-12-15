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
