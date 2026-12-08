import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The guardrail confidence. */
export const ConfidenceAmazonBedrockConverseApi = {
  None: "NONE",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
} as const;
export type ConfidenceAmazonBedrockConverseApi =
  | (typeof ConfidenceAmazonBedrockConverseApi)[keyof typeof ConfidenceAmazonBedrockConverseApi]
  | (string & {});

export const confidenceAmazonBedrockConverseApiSchema: EnumSchema<ConfidenceAmazonBedrockConverseApi> =
  s.enumOf<ConfidenceAmazonBedrockConverseApi>(ConfidenceAmazonBedrockConverseApi);
