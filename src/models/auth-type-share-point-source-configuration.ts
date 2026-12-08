import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The supported authentication type to authenticate and connect to your SharePoint site/sites. */
export const AuthTypeSharePointSourceConfiguration = {
  Oauth2ClientCredentials: "OAUTH2_CLIENT_CREDENTIALS",
  Oauth2SharepointAppOnlyClientCredentials: "OAUTH2_SHAREPOINT_APP_ONLY_CLIENT_CREDENTIALS",
} as const;
export type AuthTypeSharePointSourceConfiguration =
  | (typeof AuthTypeSharePointSourceConfiguration)[keyof typeof AuthTypeSharePointSourceConfiguration]
  | (string & {});

export const authTypeSharePointSourceConfigurationSchema: EnumSchema<AuthTypeSharePointSourceConfiguration> =
  s.enumOf<AuthTypeSharePointSourceConfiguration>(AuthTypeSharePointSourceConfiguration);
