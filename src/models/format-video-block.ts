import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The block's format. */
export const FormatVideoBlock = {
  Mkv: "mkv",
  Mov: "mov",
  Mp4: "mp4",
  Webm: "webm",
  Flv: "flv",
  Mpeg: "mpeg",
  Mpg: "mpg",
  Wmv: "wmv",
  ThreeGp: "three_gp",
} as const;
export type FormatVideoBlock = (typeof FormatVideoBlock)[keyof typeof FormatVideoBlock] | (string & {});

export const formatVideoBlockSchema: EnumSchema<FormatVideoBlock> =
  s.enumOf<FormatVideoBlock>(FormatVideoBlock);
