import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies to deny the topic. */
export const TypeAmazonBedrockGuardrailsApi = {
  Deny: "DENY",
} as const;
export type TypeAmazonBedrockGuardrailsApi =
  | (typeof TypeAmazonBedrockGuardrailsApi)[keyof typeof TypeAmazonBedrockGuardrailsApi]
  | (string & {});

export const typeAmazonBedrockGuardrailsApiSchema: EnumSchema<TypeAmazonBedrockGuardrailsApi> =
  s.enumOf<TypeAmazonBedrockGuardrailsApi>(TypeAmazonBedrockGuardrailsApi);
