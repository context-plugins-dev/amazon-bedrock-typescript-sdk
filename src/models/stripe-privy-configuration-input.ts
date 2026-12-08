import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  appSecretSourceStripePrivyConfigurationInputSchema,
  type AppSecretSourceStripePrivyConfigurationInput,
} from "./app-secret-source-stripe-privy-configuration-input.js";
import {
  authorizationPrivateKeySourceStripePrivyConfigurationInputSchema,
  type AuthorizationPrivateKeySourceStripePrivyConfigurationInput,
} from "./authorization-private-key-source-stripe-privy-configuration-input.js";
import { secretReferenceSchema, type SecretReference } from "./secret-reference.js";

export type StripePrivyConfigurationInput = {
  /** The app ID provided by Privy. */
  appId: string;
  /** The app secret provided by Privy. */
  appSecret?: string;
  /**
   * The source type of the app secret. Use MANAGED if the secret is managed by the service, or
   * EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
   */
  appSecretSource?: AppSecretSourceStripePrivyConfigurationInput;
  appSecretConfig?: SecretReference;
  /** The authorization private key for the Stripe Privy integration. */
  authorizationPrivateKey?: string;
  /**
   * The source type of the authorization private key. Use MANAGED if the secret is managed by the
   * service, or EXTERNAL if you manage the secret yourself in Amazon Web Services Secrets Manager.
   */
  authorizationPrivateKeySource?: AuthorizationPrivateKeySourceStripePrivyConfigurationInput;
  authorizationPrivateKeyConfig?: SecretReference;
  /** The authorization ID for the Stripe Privy integration. */
  authorizationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stripePrivyConfigurationInputSchema: Schema<StripePrivyConfigurationInput> =
  s.object<StripePrivyConfigurationInput>(
    {
      appId: s.string(),
      appSecret: s.optional(s.string()),
      appSecretSource: s.optional(s.lazy(() => appSecretSourceStripePrivyConfigurationInputSchema)),
      appSecretConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      authorizationPrivateKey: s.optional(s.string()),
      authorizationPrivateKeySource: s.optional(
        s.lazy(() => authorizationPrivateKeySourceStripePrivyConfigurationInputSchema),
      ),
      authorizationPrivateKeyConfig: s.optional(s.lazy(() => secretReferenceSchema)),
      authorizationId: s.string(),
    },
    { additionalProperties: s.json() },
  );
