import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Jpeg = {
  Image: "IMAGE",
  Document: "DOCUMENT",
  Audio: "AUDIO",
  Video: "VIDEO",
} as const;
export type Jpeg = (typeof Jpeg)[keyof typeof Jpeg] | (string & {});

export const jpegSchema: EnumSchema<Jpeg> = s.enumOf<Jpeg>(Jpeg);
