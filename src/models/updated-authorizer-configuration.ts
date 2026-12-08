import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authorizerConfigurationSchema, type AuthorizerConfiguration } from "./authorizer-configuration.js";

export type UpdatedAuthorizerConfiguration = {
  /** Exactly one member is set. */
  optionalValue?: AuthorizerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedAuthorizerConfigurationSchema: Schema<UpdatedAuthorizerConfiguration> =
  s.object<UpdatedAuthorizerConfiguration>(
    {
      optionalValue: s.optional(s.lazy(() => authorizerConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
