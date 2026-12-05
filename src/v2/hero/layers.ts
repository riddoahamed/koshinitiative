// Back to front. `depth` = how far the layer moves with the pointer.
// Drop the painted PNG/WebP in public/img/dawn/ and set `src` to switch a
// layer from its CSS placeholder to the art.
export interface Layer { id: string; depth: number; src?: string }

export const LAYERS: Layer[] = [
  { id: "sky", depth: 0.1 },
  { id: "sun", depth: 0.2 },
  { id: "farbank", depth: 0.35 },
  { id: "water", depth: 0.5 },
  { id: "nearbank", depth: 0.8 },
  { id: "cub", depth: 0.9 },
  { id: "front", depth: 1.4 },
];
