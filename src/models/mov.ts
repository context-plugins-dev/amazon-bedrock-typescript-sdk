import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Mov = {
  Image: "IMAGE",
  Document: "DOCUMENT",
  Audio: "AUDIO",
  Video: "VIDEO",
} as const;
export type Mov = (typeof Mov)[keyof typeof Mov] | (string & {});

export const movSchema: EnumSchema<Mov> = s.enumOf<Mov>(Mov);
