import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authTypeSharePointSourceConfigurationSchema,
  type AuthTypeSharePointSourceConfiguration,
} from "./auth-type-share-point-source-configuration.js";

export type SharePointSourceConfiguration = {
  /** The identifier of your Microsoft 365 tenant. */
  tenantId?: string;
  /** The domain of your SharePoint instance or site URL/URLs. */
  domain: string;
  /** A list of one or more SharePoint site URLs. */
  siteUrls: string[];
  /** The supported host type, whether online/cloud or server/on-premises. @default "ONLINE" */
  hostType?: "ONLINE";
  /**
   * The supported authentication type to authenticate and connect to your SharePoint site/sites.
   */
  authType: AuthTypeSharePointSourceConfiguration;
  /**
   * The Amazon Resource Name of an Secrets Manager secret that stores your authentication
   * credentials for your SharePoint site/sites. For more information on the key-value pairs that
   * must be included in your secret, depending on your authentication type, see SharePoint
   * connection configuration.
   */
  credentialsSecretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sharePointSourceConfigurationSchema: Schema<SharePointSourceConfiguration> =
  s.object<SharePointSourceConfiguration>(
    {
      tenantId: s.optional(s.string()),
      domain: s.string(),
      siteUrls: s.array(s.string()),
      hostType: s.defaulted(s.literal("ONLINE"), "ONLINE"),
      authType: authTypeSharePointSourceConfigurationSchema,
      credentialsSecretArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
