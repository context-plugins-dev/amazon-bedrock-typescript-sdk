import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authTypeSchema, type AuthType } from "./auth-type.js";

export type ConfluenceSourceConfiguration = {
  /** The Confluence host URL or instance URL. */
  hostUrl: string;
  /** The supported host type, whether online/cloud or server/on-premises. @default "SAAS" */
  hostType?: "SAAS";
  /** The supported authentication type to authenticate and connect to your Confluence instance. */
  authType: AuthType;
  /**
   * The Amazon Resource Name of an Secrets Manager secret that stores your authentication
   * credentials for your Confluence instance URL. For more information on the key-value pairs that
   * must be included in your secret, depending on your authentication type, see Confluence
   * connection configuration.
   */
  credentialsSecretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const confluenceSourceConfigurationSchema: Schema<ConfluenceSourceConfiguration> =
  s.object<ConfluenceSourceConfiguration>(
    {
      hostUrl: s.string(),
      hostType: s.defaulted(s.literal("SAAS"), "SAAS"),
      authType: authTypeSchema,
      credentialsSecretArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
