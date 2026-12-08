import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the image data that will be streamed in subsequent delta events. */
export const FormatImageBlockStart = {
  Png: "png",
  Jpeg: "jpeg",
  Gif: "gif",
  Webp: "webp",
} as const;
export type FormatImageBlockStart =
  | (typeof FormatImageBlockStart)[keyof typeof FormatImageBlockStart]
  | (string & {});

export const formatImageBlockStartSchema: EnumSchema<FormatImageBlockStart> =
  s.enumOf<FormatImageBlockStart>(FormatImageBlockStart);
