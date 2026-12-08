import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lambdaInterceptorConfigurationSchema,
  type LambdaInterceptorConfiguration,
} from "./lambda-interceptor-configuration.js";

/** Exactly one member is set. */
export type InterceptorConfiguration = {
  lambda?: LambdaInterceptorConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interceptorConfigurationSchema: Schema<InterceptorConfiguration> =
  s.object<InterceptorConfiguration>(
    {
      lambda: s.optional(s.lazy(() => lambdaInterceptorConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
