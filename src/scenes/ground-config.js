/**
 * Exact ground-contact coordinates & sun/light shadow geometry for every painted scene.
 * All (x, y) coordinates are percentages of the UNCROPPED painted WebP image.
 * The matching `.ex-ground-plane` box is sized and anchored identically to `object-fit: cover`,
 * so characters, contact shadows, long shadows, and the seaside bottle stay pixel-locked
 * to the ground across every screen ratio (phone, square, desktop, ultrawide) and camera zoom.
 */

export const GROUND_CONFIG = {
  // 7: Bamboo Forest (sun rays enter from upper-right)
  7: {
    landscape: {
      anchorX: 0.5, anchorY: 1.0,
      chibi: { x: 50, y: 90.5, w: 5.0 },
      shadow: { skew: 44, sx: 1.65, sy: 0.62, tx: -18, ty: 2, opacity: 0.42, color: '18, 28, 18' },
    },
    portrait: {
      anchorX: 0.5, anchorY: 1.0,
      chibi: { x: 50.5, y: 88.5, w: 11.4 },
      shadow: { skew: 42, sx: 1.55, sy: 0.6, tx: -16, ty: 2, opacity: 0.44, color: '16, 26, 16' },
    },
  },

  // 8: Rain in Kyoto (overcast rain twilight, warm street lanterns on both sides)
  8: {
    landscape: {
      anchorX: 0.5, anchorY: 1.0,
      chibi: { x: 50, y: 90.0, w: 5.2 },
      shadow: { skew: 0, sx: 1.15, sy: 0.58, tx: 0, ty: 1, opacity: 0.48, color: '10, 12, 24' },
    },
    portrait: {
      anchorX: 0.5, anchorY: 1.0,
      chibi: { x: 49, y: 86.5, w: 11.2 },
      shadow: { skew: 0, sx: 1.12, sy: 0.56, tx: 0, ty: 1, opacity: 0.48, color: '10, 12, 24' },
    },
  },

  // 9: Snowy Onsen (standing on solid foreground stone rim, out of the water)
  9: {
    landscape: {
      anchorX: 0.44, anchorY: 1.0,
      chibi: { x: 27.5, y: 90.5, w: 5.0 },
      shadow: { skew: 30, sx: 1.35, sy: 0.56, tx: -12, ty: 2, opacity: 0.42, color: '18, 28, 48' },
    },
    portrait: {
      anchorX: 0.5, anchorY: 1.0,
      chibi: { x: 50, y: 90.5, w: 11.0 },
      shadow: { skew: 26, sx: 1.3, sy: 0.56, tx: -10, ty: 2, opacity: 0.42, color: '18, 28, 48' },
    },
  },

  // 10: Seaside Sunset (hero fix: sand on landscape, coastal path on portrait)
  10: {
    landscape: {
      // Keeps BOTH sun (left ~34%) and dry sand (right ~66–82%) framed even on square-ish windows
      anchorX: 0.62, anchorY: 1.0,
      // Both feet planted squarely on the dry sand; long shadows stretch down-right away from the sun
      chibi: { x: 72.5, y: 91.6, w: 5.0 },
      shadow: { skew: -62, sx: 2.65, sy: 0.48, tx: 46, ty: 3, opacity: 0.58, color: '34, 18, 28' },
      // Bottle half-buried in damp sand right at the water's edge, slightly tilted
      bottle: {
        x: 56.5, y: 89.6, w: 3.1, rotate: -32, buried: true,
        shadow: { skew: -62, sx: 2.25, sy: 0.44, tx: 22, ty: 2, opacity: 0.56, color: '32, 18, 26' },
      },
    },
    portrait: {
      anchorX: 0.5, anchorY: 1.0,
      // Both feet planted squarely on the sunlit path BELOW the lower rail, clear ABOVE the slim progress pill
      chibi: { x: 57, y: 94.1, w: 9.2 },
      shadow: { skew: 58, sx: 2.35, sy: 0.44, tx: -36, ty: 3, opacity: 0.6, color: '30, 18, 28' },
      // Bottle resting on the sunlit path right beside them, slightly tilted
      bottle: {
        x: 42.5, y: 94.6, w: 5.6, rotate: -24, buried: false,
        shadow: { skew: 58, sx: 2.05, sy: 0.42, tx: -18, ty: 2, opacity: 0.58, color: '28, 16, 26' },
      },
    },
  },

  // 11: Firefly Valley (grassy bank in landscape, arched wooden bridge in portrait)
  11: {
    landscape: {
      anchorX: 0.45, anchorY: 1.0,
      chibi: { x: 31, y: 85.5, w: 4.8 },
      shadow: { skew: 0, sx: 1.15, sy: 0.55, tx: 0, ty: 1, opacity: 0.44, color: '8, 16, 16' },
    },
    portrait: {
      anchorX: 0.5, anchorY: 0.85,
      chibi: { x: 54, y: 63.2, w: 6.4 },
      shadow: { skew: 0, sx: 1.12, sy: 0.52, tx: 0, ty: 1, opacity: 0.46, color: '10, 16, 20' },
    },
  },

  // 12: Autumn Temple (sun rays upper-left on landscape, upper-right on portrait)
  12: {
    landscape: {
      anchorX: 0.46, anchorY: 1.0,
      chibi: { x: 36, y: 89.5, w: 5.0 },
      shadow: { skew: -48, sx: 1.8, sy: 0.58, tx: 22, ty: 2, opacity: 0.42, color: '44, 24, 18' },
    },
    portrait: {
      anchorX: 0.5, anchorY: 1.0,
      chibi: { x: 55.5, y: 85.5, w: 10.8 },
      shadow: { skew: 46, sx: 1.72, sy: 0.56, tx: -20, ty: 2, opacity: 0.42, color: '44, 24, 18' },
    },
  },

  // 13: Summer Festival (uses portrait riverbank painting for both orientations)
  13: {
    landscape: {
      anchorX: 0.5, anchorY: 0.96,
      chibi: { x: 36, y: 89.2, w: 5.2 },
      shadow: { skew: 34, sx: 1.45, sy: 0.52, tx: -12, ty: 2, opacity: 0.52, color: '14, 12, 26' },
      forcePortraitAspect: true,
    },
    portrait: {
      anchorX: 0.5, anchorY: 1.0,
      chibi: { x: 39, y: 88.5, w: 10.6 },
      shadow: { skew: 34, sx: 1.38, sy: 0.55, tx: -12, ty: 2, opacity: 0.5, color: '14, 12, 26' },
      forcePortraitAspect: true,
    },
  },
};

/**
 * Compute exact rendered rectangle of an `object-fit: cover` image inside a container.
 */
export function computeCoverRect(cw, ch, imgAspect, anchorX = 0.5, anchorY = 1.0) {
  if (!cw || !ch || !imgAspect) return { left: 0, top: 0, width: cw, height: ch };
  const cAspect = cw / ch;
  let width, height;
  if (cAspect > imgAspect) {
    width = cw;
    height = cw / imgAspect;
  } else {
    height = ch;
    width = ch * imgAspect;
  }
  return {
    left: (cw - width) * anchorX,
    top: (ch - height) * anchorY,
    width,
    height,
  };
}
