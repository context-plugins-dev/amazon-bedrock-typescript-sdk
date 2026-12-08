import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the API key secret. Use MANAGED if the secret is managed by the service, or
 * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
 */
export const ApiKeySecretSourceVariantTuinyo = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type ApiKeySecretSourceVariantTuinyo =
  | (typeof ApiKeySecretSourceVariantTuinyo)[keyof typeof ApiKeySecretSourceVariantTuinyo]
  | (string & {});

export const apiKeySecretSourceVariantTuinyoSchema: EnumSchema<ApiKeySecretSourceVariantTuinyo> =
  s.enumOf<ApiKeySecretSourceVariantTuinyo>(ApiKeySecretSourceVariantTuinyo);
