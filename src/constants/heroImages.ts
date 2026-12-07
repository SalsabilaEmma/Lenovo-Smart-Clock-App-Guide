import { ImageSourcePropType } from 'react-native';

// Product photos (white matte JPG, converted in Task C2/C3 from the transparent
// originals kept in assets-source/gallery/). lenovo1-5 = red variant,
// lenovo6-10 = blue-gray variant.
export const LENOVO_1: ImageSourcePropType = require('../assets/images/gallery-content/lenovo1.jpg');
export const LENOVO_2: ImageSourcePropType = require('../assets/images/gallery-content/lenovo2.jpg');
export const LENOVO_3: ImageSourcePropType = require('../assets/images/gallery-content/lenovo3.jpg');
export const LENOVO_4: ImageSourcePropType = require('../assets/images/gallery-content/lenovo4.jpg');
export const LENOVO_5: ImageSourcePropType = require('../assets/images/gallery-content/lenovo5.jpg');
export const LENOVO_6: ImageSourcePropType = require('../assets/images/gallery-content/lenovo6.jpg');
export const LENOVO_7: ImageSourcePropType = require('../assets/images/gallery-content/lenovo7.jpg');
export const LENOVO_8: ImageSourcePropType = require('../assets/images/gallery-content/lenovo8.jpg');
export const LENOVO_9: ImageSourcePropType = require('../assets/images/gallery-content/lenovo9.jpg');
export const LENOVO_10: ImageSourcePropType = require('../assets/images/gallery-content/lenovo10.jpg');

/** Real pixel size of every gallery JPG; pass to GeneralHeroImage realWidth/realHeight. */
export const HERO_IMAGE_SIZE = { width: 1200, height: 964 } as const;

export type HeroContentId =
  | 'gen_01' | 'gen_02' | 'gen_03' | 'gen_04' | 'gen_05' | 'gen_06' | 'gen_07' | 'gen_08'
  | 'int_01' | 'int_02' | 'int_03' | 'int_04' | 'int_05' | 'int_06';

/** Hero photo per content file (see the Task C3 report for the reasoning). */
export const HERO_IMAGES: Record<HeroContentId, ImageSourcePropType> = {
  gen_01: LENOVO_7,  // Alexa app: front view with the blue Alexa light bar
  gen_02: LENOVO_10, // 2.4GHz Wi-Fi: general front + back pair
  gen_03: LENOVO_8,  // display indicators: full icon set on the display
  gen_04: LENOVO_5,  // privacy: back view with the mute switch (red, no blue-gray back view)
  gen_05: LENOVO_9,  // brightness: straight front display
  gen_06: LENOVO_8,  // which model: front with Lenovo badge, non-touch LED display
  gen_07: LENOVO_6,  // snooze: angled top view with the alarm setup button
  gen_08: LENOVO_4,  // known limits (no audio out): back view, only power + mute (red)
  int_01: LENOVO_2,  // snooze calculator: top view with alarm button (red, lenovo6 is next to it)
  int_02: LENOVO_10, // Wi-Fi readiness: general front + back pair
  int_03: LENOVO_9,  // troubleshooter: front display
  int_04: LENOVO_6,  // weekly alarm planner: top view with the alarm setup button
  int_05: LENOVO_7,  // button combos: straight view with all four top buttons
  int_06: LENOVO_3,  // setup checklist: adapter plugged in (red, only red photos show it)
};
