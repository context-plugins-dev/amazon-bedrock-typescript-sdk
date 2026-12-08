import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The configured guardrail action when PII entity is detected. */
export const ActionAmazonBedrockGuardrailsApi = {
  Block: "BLOCK",
  Anonymize: "ANONYMIZE",
  None: "NONE",
} as const;
export type ActionAmazonBedrockGuardrailsApi =
  | (typeof ActionAmazonBedrockGuardrailsApi)[keyof typeof ActionAmazonBedrockGuardrailsApi]
  | (string & {});

export const actionAmazonBedrockGuardrailsApiSchema: EnumSchema<ActionAmazonBedrockGuardrailsApi> =
  s.enumOf<ActionAmazonBedrockGuardrailsApi>(ActionAmazonBedrockGuardrailsApi);
