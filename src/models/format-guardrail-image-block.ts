import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format details for the file type of the image blocked by the guardrail. */
export const FormatGuardrailImageBlock = {
  Png: "png",
  Jpeg: "jpeg",
} as const;
export type FormatGuardrailImageBlock =
  | (typeof FormatGuardrailImageBlock)[keyof typeof FormatGuardrailImageBlock]
  | (string & {});

export const formatGuardrailImageBlockSchema: EnumSchema<FormatGuardrailImageBlock> =
  s.enumOf<FormatGuardrailImageBlock>(FormatGuardrailImageBlock);
