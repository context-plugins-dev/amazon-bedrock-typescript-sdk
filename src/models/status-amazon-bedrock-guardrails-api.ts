import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the guardrail. */
export const StatusAmazonBedrockGuardrailsApi = {
  Creating: "CREATING",
  Updating: "UPDATING",
  Versioning: "VERSIONING",
  Ready: "READY",
  Failed: "FAILED",
  Deleting: "DELETING",
} as const;
export type StatusAmazonBedrockGuardrailsApi =
  | (typeof StatusAmazonBedrockGuardrailsApi)[keyof typeof StatusAmazonBedrockGuardrailsApi]
  | (string & {});

export const statusAmazonBedrockGuardrailsApiSchema: EnumSchema<StatusAmazonBedrockGuardrailsApi> =
  s.enumOf<StatusAmazonBedrockGuardrailsApi>(StatusAmazonBedrockGuardrailsApi);
