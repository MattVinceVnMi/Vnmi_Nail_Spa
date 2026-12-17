/**
 * IMAGE MANIFEST
 *
 * Every image on the site is declared here once.
 *
 * Current delivery is via Cloudinary public IDs (folder: `VNMiNailSpa`) so
 * Next's custom loader can request right-sized variants. Keep width/height and
 * wrapper aspect ratios in sync when replacing assets.
 *
 * TO REPLACE: upload the new image to Cloudinary under the matching public ID
 * in `VNMiNailSpa/*` (or update the `src` ID here), keeping the same aspect
 * ratio. Update `alt` while you're there — descriptive alt text is worth real
 * local-SEO points on a salon site.
 *
 * Aspect ratios are load-bearing. The wrappers reserve the box before the
 * image resolves, which is what keeps CLS at 0. If you swap in a photo with a
 * different ratio, change the wrapper class too — don't just let it letterbox.
 */

export const media = {
  /**
   * Full-bleed hero background — ART DIRECTED, two separate files.
   *
   * `src` is the landscape plate, 3:2, centre-weighted. On a 375x812 phone a
   * 3:2 crop keeps roughly the middle third of the frame: the composition that
   * reads on a laptop becomes an anonymous close-up. `mobileSrc` is a portrait
   * 3:4 crop shot for that shape instead, and it is a smaller file besides —
   * the phone never downloads the 2400px landscape at all (see the <picture>
   * element in components/Hero.js, which is what makes that true).
   *
   * TO REPLACE: keep the same IDs and ratios — `VNMiNailSpa/hero` at 3:2 and
   * `VNMiNailSpa/hero-mobile` at 3:4. They should read as the same room, not
   * two different businesses.
   *
   * `video` is an optional Cloudinary *video* public ID (null disables it).
   * It plays full-bleed over the image pair, which stays underneath as the
   * fallback whenever the gates in <Hero> say no — reduced-motion, a reported
   * 2g/3g/Data-Saver connection, or the video failing to load. Muted, looped,
   * no controls: it's wallpaper, not content.
   *
   * Cloudinary does the encoding (see `cloudinaryVideoUrl` and <Hero>): format
   * and quality per browser, audio stripped, 720p on desktop and a 9:16 centre
   * crop on phones. Upload the full-quality master; don't pre-compress it.
   * Video and image public IDs live in separate namespaces on Cloudinary, so
   * this `VNMiNailSpa/hero` does not collide with the image of the same ID.
   */
  hero: {
    src: 'VNMiNailSpa/hero',
    width: 2400,
    height: 1600,
    mobileSrc: 'VNMiNailSpa/hero-mobile',
    mobileWidth: 1200,
    mobileHeight: 1600,
    video: 'VNMiNailSpa/hero',
    alt: 'The V&Mi Nail Spa studio interior in Boca Raton',
  },

  // About / story portrait. 4:5 temporary stock image.
  about: {
    src: 'VNMiNailSpa/about',
    width: 1200,
    height: 1500,
    alt: 'A manicure in progress with precise nail care',
  },

  /**
   * Gallery. The first item is the featured tile and spans 2x2 on desktop —
   * give it your strongest portrait shot (4:5). The rest are square (1:1).
   */
  gallery: [
    { src: 'VNMiNailSpa/gallery-01', width: 1200, height: 1500, alt: 'Almond-shaped manicure in a deep purple finish', featured: true },
    { src: 'VNMiNailSpa/gallery-02', width: 1000, height: 1000, alt: 'Curated nail polish colors ready for a manicure' },
    { src: 'VNMiNailSpa/gallery-03', width: 1000, height: 1000, alt: 'Glossy purple manicure detail' },
    { src: 'VNMiNailSpa/gallery-04', width: 1000, height: 1000, alt: 'Nail care service in progress' },
    { src: 'VNMiNailSpa/gallery-05', width: 1000, height: 1000, alt: 'Pedicure detail with a rich red finish' },
    { src: 'VNMiNailSpa/gallery-06', width: 1000, height: 1000, alt: 'Colorful painted nail detail' },
    { src: 'VNMiNailSpa/gallery-07', width: 1000, height: 1000, alt: 'Almond-shaped manicure detail' },
    { src: 'VNMiNailSpa/gallery-08', width: 1000, height: 1000, alt: 'Hand holding a nail polish jar' },
  ],

  /**
   * "Why V&Mi" pillar cards, 4:3. Temporary stock photography is used until
   * the salon's own studio photography is ready.
   */
  pillars: [
    {
      id: 'sanitation',
      src: 'VNMiNailSpa/pillar-sanitation',
      width: 1200,
      height: 900,
      alt: 'Careful manicure service with professional tools',
    },
    {
      id: 'products',
      src: 'VNMiNailSpa/pillar-products',
      width: 1200,
      height: 900,
      alt: 'Nail polish colors prepared for a professional service',
    },
    {
      id: 'unhurried',
      src: 'VNMiNailSpa/pillar-unhurried',
      width: 1200,
      height: 900,
      alt: 'Pedicure detail with a polished red finish',
    },
    {
      id: 'finished',
      src: 'VNMiNailSpa/pillar-finished',
      width: 1200,
      height: 900,
      alt: 'A finished almond-shaped manicure',
    },
  ],

  /**
   * Services menu category banners, 21:9. One temporary stock image per
   * category, matched by `id`; replace with V&Mi photography when available.
   */
  categories: [
    { id: 'manicure', src: 'VNMiNailSpa/category-manicure', width: 1680, height: 720, alt: 'Manicure service in progress' },
    { id: 'pedicure', src: 'VNMiNailSpa/category-pedicure', width: 1680, height: 720, alt: 'Pedicure detail with polished toes' },
    { id: 'dipping-powder', src: 'VNMiNailSpa/category-dipping-powder', width: 1680, height: 720, alt: 'Glossy purple manicure detail' },
    { id: 'enhancements', src: 'VNMiNailSpa/category-enhancements', width: 1680, height: 720, alt: 'Almond-shaped manicure detail' },
    { id: 'waxing', src: 'VNMiNailSpa/category-waxing', width: 1680, height: 720, alt: 'Polished manicure detail' },
    { id: 'add-ons', src: 'VNMiNailSpa/category-add-ons', width: 1680, height: 720, alt: 'Nail polish colors ready for a custom finish' },
    { id: 'kids', src: 'VNMiNailSpa/category-kids', width: 1680, height: 720, alt: 'Playful nail art detail' },
  ],
};

/**
 * TESTIMONIALS
 *
 * TODO(vince): replace with real reviews from the Google Business Profile.
 * These are placeholders and are marked as such — do not publish them as
 * real customer quotes. Attribute first name + last initial only, which is
 * how Google displays them and avoids any consent question.
 */
export const testimonials = [
  {
    quote:
      'I have been going for two years and have never once had a rushed appointment. They take the time, and it shows — my dip sets last a full four weeks without a single chip.',
    name: 'Danielle R.',
    source: 'Google Review',
    placeholder: true,
  },
  {
    quote:
      'The jelly pedicure is worth every minute. The water stays hot the whole way through, which sounds like a small thing until you have had the alternative everywhere else.',
    name: 'Marisol T.',
    source: 'Google Review',
    placeholder: true,
  },
  {
    quote:
      'They opened a brand new file and buffer in front of me without my asking. That told me everything I needed to know about how the rest of the place is run.',
    name: 'Karen L.',
    source: 'Google Review',
    placeholder: true,
  },
  {
    quote:
      'I came in with a badly damaged set from another salon. They soaked it off properly instead of drilling it down, and my natural nails actually recovered.',
    name: 'Ana P.',
    source: 'Google Review',
    placeholder: true,
  },
  {
    quote:
      'I brought my daughter in for the princess manicure before a school dance. They were patient with her, kept it short, and she has not stopped looking at her hands since.',
    name: 'Jessica W.',
    source: 'Google Review',
    placeholder: true,
  },
  {
    quote:
      'Booked an ombré set on a Saturday expecting a wait and got seated within ten minutes. The shaping is the cleanest I have had in Boca — the sidewalls are actually straight.',
    name: 'Priya N.',
    source: 'Google Review',
    placeholder: true,
  },
  {
    quote:
      'They told me my nails were too thin for a full set that day and did a strengthening manicure instead. Nobody has ever talked me out of the more expensive service before.',
    name: 'Robert C.',
    source: 'Google Review',
    placeholder: true,
  },
  {
    quote:
      'Been coming for eight months. Same technician every time, remembers the shape I like, no reminding needed. That consistency is the whole reason I stopped shopping around.',
    name: 'Lisa M.',
    source: 'Google Review',
    placeholder: true,
  },
  {
    quote:
      'The waxing is quick and genuinely painless compared to where I used to go, and they never try to upsell me into three more areas while I am lying there.',
    name: 'Sofia G.',
    source: 'Google Review',
    placeholder: true,
  },
];
