import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The format details for the image type of the guardrail converse image block. */
export const FormatGuardrailConverseImageBlock = {
  Png: "png",
  Jpeg: "jpeg",
} as const;
export type FormatGuardrailConverseImageBlock =
  | (typeof FormatGuardrailConverseImageBlock)[keyof typeof FormatGuardrailConverseImageBlock]
  | (string & {});

export const formatGuardrailConverseImageBlockSchema: EnumSchema<FormatGuardrailConverseImageBlock> =
  s.enumOf<FormatGuardrailConverseImageBlock>(FormatGuardrailConverseImageBlock);
