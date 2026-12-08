import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the image. */
export const FormatImageBlock = {
  Png: "png",
  Jpeg: "jpeg",
  Gif: "gif",
  Webp: "webp",
} as const;
export type FormatImageBlock = (typeof FormatImageBlock)[keyof typeof FormatImageBlock] | (string & {});

export const formatImageBlockSchema: EnumSchema<FormatImageBlock> =
  s.enumOf<FormatImageBlock>(FormatImageBlock);
