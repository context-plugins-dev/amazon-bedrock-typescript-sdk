import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the API key secret. Either MANAGED if the secret is managed by the service, or
 * EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
 */
export const ApiKeySecretSourceVariantTbooux = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type ApiKeySecretSourceVariantTbooux =
  | (typeof ApiKeySecretSourceVariantTbooux)[keyof typeof ApiKeySecretSourceVariantTbooux]
  | (string & {});

export const apiKeySecretSourceVariantTboouxSchema: EnumSchema<ApiKeySecretSourceVariantTbooux> =
  s.enumOf<ApiKeySecretSourceVariantTbooux>(ApiKeySecretSourceVariantTbooux);
