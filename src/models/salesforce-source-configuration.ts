import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SalesforceSourceConfiguration = {
  /** The Salesforce host URL or instance URL. */
  hostUrl: string;
  /**
   * The supported authentication type to authenticate and connect to your Salesforce instance.
   *
   * @default "OAUTH2_CLIENT_CREDENTIALS"
   */
  authType?: "OAUTH2_CLIENT_CREDENTIALS";
  /**
   * The Amazon Resource Name of an Secrets Manager secret that stores your authentication
   * credentials for your Salesforce instance URL. For more information on the key-value pairs that
   * must be included in your secret, depending on your authentication type, see Salesforce
   * connection configuration.
   */
  credentialsSecretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesforceSourceConfigurationSchema: Schema<SalesforceSourceConfiguration> =
  s.object<SalesforceSourceConfiguration>(
    {
      hostUrl: s.string(),
      authType: s.defaulted(s.literal("OAUTH2_CLIENT_CREDENTIALS"), "OAUTH2_CLIENT_CREDENTIALS"),
      credentialsSecretArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
