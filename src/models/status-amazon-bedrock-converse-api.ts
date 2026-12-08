import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status for the tool result content block. This field is only supported by Amazon Nova and
 * Anthropic Claude 3 and 4 models.
 */
export const StatusAmazonBedrockConverseApi = {
  Success: "success",
  Error: "error",
} as const;
export type StatusAmazonBedrockConverseApi =
  | (typeof StatusAmazonBedrockConverseApi)[keyof typeof StatusAmazonBedrockConverseApi]
  | (string & {});

export const statusAmazonBedrockConverseApiSchema: EnumSchema<StatusAmazonBedrockConverseApi> =
  s.enumOf<StatusAmazonBedrockConverseApi>(StatusAmazonBedrockConverseApi);
