import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status for the tool result content block. This field is only supported by Amazon Nova and
 * Anthropic Claude 3 and 4 models.
 */
export const StatusToolResultBlock = {
  Success: "success",
  Error: "error",
} as const;
export type StatusToolResultBlock =
  | (typeof StatusToolResultBlock)[keyof typeof StatusToolResultBlock]
  | (string & {});

export const statusToolResultBlockSchema: EnumSchema<StatusToolResultBlock> =
  s.enumOf<StatusToolResultBlock>(StatusToolResultBlock);
