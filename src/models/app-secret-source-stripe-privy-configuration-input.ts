import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the app secret. Use MANAGED if the secret is managed by the service, or
 * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
 */
export const AppSecretSourceStripePrivyConfigurationInput = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type AppSecretSourceStripePrivyConfigurationInput =
  | (typeof AppSecretSourceStripePrivyConfigurationInput)[keyof typeof AppSecretSourceStripePrivyConfigurationInput]
  | (string & {});

export const appSecretSourceStripePrivyConfigurationInputSchema: EnumSchema<AppSecretSourceStripePrivyConfigurationInput> =
  s.enumOf<AppSecretSourceStripePrivyConfigurationInput>(AppSecretSourceStripePrivyConfigurationInput);
