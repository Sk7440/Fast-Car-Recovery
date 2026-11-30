import { PHOTOS, type SitePhoto } from './images';

/** "Our truck. Our jobs." — real job photos only, never stock. */
export const JOB_PHOTOS: readonly SitePhoto[] = [
  PHOTOS.rangeRoverNight,
  PHOTOS.gClass,
  PHOTOS.camaroResidential,
  PHOTOS.gmcSierra,
  PHOTOS.bmwX5,
  PHOTOS.jetourT2,
  PHOTOS.camaroLow,
  PHOTOS.isuzuTruck,
  PHOTOS.rangeRoverDay,
].filter((photo) => !photo.stock);
