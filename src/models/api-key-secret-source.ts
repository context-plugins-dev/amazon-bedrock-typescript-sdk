import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the API key secret for the Coinbase Developer Platform. Use MANAGED if the
 * secret is managed by the service, or EXTERNAL if you manage the secret yourself in Amazon Web
 * Services Secrets Manager.
 */
export const ApiKeySecretSource = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type ApiKeySecretSource = (typeof ApiKeySecretSource)[keyof typeof ApiKeySecretSource] | (string & {});

export const apiKeySecretSourceSchema: EnumSchema<ApiKeySecretSource> =
  s.enumOf<ApiKeySecretSource>(ApiKeySecretSource);
