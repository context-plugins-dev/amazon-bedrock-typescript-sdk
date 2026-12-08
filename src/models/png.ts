import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Png = {
  Image: "IMAGE",
  Document: "DOCUMENT",
  Audio: "AUDIO",
  Video: "VIDEO",
} as const;
export type Png = (typeof Png)[keyof typeof Png] | (string & {});

export const pngSchema: EnumSchema<Png> = s.enumOf<Png>(Png);
