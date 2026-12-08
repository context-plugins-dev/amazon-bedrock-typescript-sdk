import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Mp4 = {
  Image: "IMAGE",
  Document: "DOCUMENT",
  Audio: "AUDIO",
  Video: "VIDEO",
} as const;
export type Mp4 = (typeof Mp4)[keyof typeof Mp4] | (string & {});

export const mp4Schema: EnumSchema<Mp4> = s.enumOf<Mp4>(Mp4);
