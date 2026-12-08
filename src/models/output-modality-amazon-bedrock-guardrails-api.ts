import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OutputModalityAmazonBedrockGuardrailsApi = {
  Text: "TEXT",
  Image: "IMAGE",
} as const;
export type OutputModalityAmazonBedrockGuardrailsApi =
  | (typeof OutputModalityAmazonBedrockGuardrailsApi)[keyof typeof OutputModalityAmazonBedrockGuardrailsApi]
  | (string & {});

export const outputModalityAmazonBedrockGuardrailsApiSchema: EnumSchema<OutputModalityAmazonBedrockGuardrailsApi> =
  s.enumOf<OutputModalityAmazonBedrockGuardrailsApi>(OutputModalityAmazonBedrockGuardrailsApi);
