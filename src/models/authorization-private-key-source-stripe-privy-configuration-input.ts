import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The source type of the authorization private key. Use MANAGED if the secret is managed by the
 * service, or EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
 */
export const AuthorizationPrivateKeySourceStripePrivyConfigurationInput = {
  Managed: "MANAGED",
  External: "EXTERNAL",
} as const;
export type AuthorizationPrivateKeySourceStripePrivyConfigurationInput =
  | (typeof AuthorizationPrivateKeySourceStripePrivyConfigurationInput)[keyof typeof AuthorizationPrivateKeySourceStripePrivyConfigurationInput]
  | (string & {});

export const authorizationPrivateKeySourceStripePrivyConfigurationInputSchema: EnumSchema<AuthorizationPrivateKeySourceStripePrivyConfigurationInput> =
  s.enumOf<AuthorizationPrivateKeySourceStripePrivyConfigurationInput>(
    AuthorizationPrivateKeySourceStripePrivyConfigurationInput,
  );
