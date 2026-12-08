import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InputModalityAmazonBedrockGuardrailsApi = {
  Text: "TEXT",
  Image: "IMAGE",
} as const;
export type InputModalityAmazonBedrockGuardrailsApi =
  | (typeof InputModalityAmazonBedrockGuardrailsApi)[keyof typeof InputModalityAmazonBedrockGuardrailsApi]
  | (string & {});

export const inputModalityAmazonBedrockGuardrailsApiSchema: EnumSchema<InputModalityAmazonBedrockGuardrailsApi> =
  s.enumOf<InputModalityAmazonBedrockGuardrailsApi>(InputModalityAmazonBedrockGuardrailsApi);
