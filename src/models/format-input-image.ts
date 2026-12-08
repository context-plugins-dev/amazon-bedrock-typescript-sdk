import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format of the input image. Supported formats include png, gif, jpeg, and webp. */
export const FormatInputImage = {
  Png: "png",
  Jpeg: "jpeg",
  Gif: "gif",
  Webp: "webp",
} as const;
export type FormatInputImage = (typeof FormatInputImage)[keyof typeof FormatInputImage] | (string & {});

export const formatInputImageSchema: EnumSchema<FormatInputImage> =
  s.enumOf<FormatInputImage>(FormatInputImage);
