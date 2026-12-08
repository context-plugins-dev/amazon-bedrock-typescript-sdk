import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appSecretSourceSchema, type AppSecretSource } from "./app-secret-source.js";
import {
  authorizationPrivateKeySourceSchema,
  type AuthorizationPrivateKeySource,
} from "./authorization-private-key-source.js";
import { secretSchema, type Secret } from "./secret.js";

export type StripePrivyConfigurationOutput = {
  /** The app ID provided by Privy. */
  appId: string;
  appSecretArn: Secret;
  /**
   * The JSON key used to extract the app secret value from the Amazon Web Services Secrets Manager
   * secret.
   */
  appSecretJsonKey?: string;
  /**
   * The source type of the app secret. Either MANAGED if the secret is managed by the service, or
   * EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
   */
  appSecretSource?: AppSecretSource;
  authorizationPrivateKeyArn: Secret;
  /**
   * The JSON key used to extract the authorization private key value from the Amazon Web Services
   * Secrets Manager secret.
   */
  authorizationPrivateKeyJsonKey?: string;
  /**
   * The source type of the authorization private key. Either MANAGED if the secret is managed by
   * the service, or EXTERNAL if managed by the user in Amazon Web Services Secrets Manager.
   */
  authorizationPrivateKeySource?: AuthorizationPrivateKeySource;
  /** The authorization ID for the Stripe Privy integration. */
  authorizationId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stripePrivyConfigurationOutputSchema: Schema<StripePrivyConfigurationOutput> =
  s.object<StripePrivyConfigurationOutput>(
    {
      appId: s.string(),
      appSecretArn: secretSchema,
      appSecretJsonKey: s.optional(s.string()),
      appSecretSource: s.optional(s.lazy(() => appSecretSourceSchema)),
      authorizationPrivateKeyArn: secretSchema,
      authorizationPrivateKeyJsonKey: s.optional(s.string()),
      authorizationPrivateKeySource: s.optional(s.lazy(() => authorizationPrivateKeySourceSchema)),
      authorizationId: s.string(),
    },
    { additionalProperties: s.json() },
  );
