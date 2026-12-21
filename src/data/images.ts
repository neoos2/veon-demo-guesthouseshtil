// Client photos (Weblium CDN of the current site), optimised to WebP in public/img/.
export interface ImageMeta { w: number; h: number; widths: number[]; }
export const images: Record<string, ImageMeta> = {
  "hero-wide": { w: 1920, h: 720, widths: [800, 1280, 1920] },
  "hero-tall": { w: 940, h: 705, widths: [480, 940] },
  "room-penthouse": { w: 1920, h: 2560, widths: [480, 800, 1200] },
  "water-house": { w: 960, h: 1280, widths: [480, 800, 960] },
  "water-house-living": { w: 960, h: 1280, widths: [480, 800, 960] },
  "room-studio": { w: 960, h: 1280, widths: [480, 800, 960] },
  "room-smart": { w: 960, h: 1280, widths: [480, 800, 960] },
  "room-luxury": { w: 987, h: 1316, widths: [480, 800, 987] },
  "room-standard": { w: 1316, h: 987, widths: [480, 800, 1316] },
  "bathhouse": { w: 960, h: 1280, widths: [480, 800, 960] },
  "gazebo": { w: 1316, h: 1755, widths: [480, 800, 1200] },
  "facade": { w: 941, h: 1672, widths: [480, 800, 941] },
};
