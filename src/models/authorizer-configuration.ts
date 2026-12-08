import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customJwtAuthorizerConfigurationSchema,
  type CustomJwtAuthorizerConfiguration,
} from "./custom-jwt-authorizer-configuration.js";

/** Exactly one member is set. */
export type AuthorizerConfiguration = {
  customJwtAuthorizer?: CustomJwtAuthorizerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authorizerConfigurationSchema: Schema<AuthorizerConfiguration> =
  s.object<AuthorizerConfiguration>(
    {
      customJwtAuthorizer: s.optional(s.lazy(() => customJwtAuthorizerConfigurationSchema)),
      _keysMap: {
        customJwtAuthorizer: "customJWTAuthorizer",
      },
    },
    { additionalProperties: s.json() },
  );
