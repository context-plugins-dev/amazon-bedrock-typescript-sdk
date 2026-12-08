import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { interceptionPointSchema, type InterceptionPoint } from "./interception-point.js";
import {
  interceptorConfigurationSchema,
  type InterceptorConfiguration,
} from "./interceptor-configuration.js";
import {
  interceptorInputConfigurationSchema,
  type InterceptorInputConfiguration,
} from "./interceptor-input-configuration.js";

export type GatewayInterceptorConfiguration = {
  /** Exactly one member is set. */
  interceptor: InterceptorConfiguration;
  /**
   * The supported points of interception. This field specifies which points during the gateway
   * invocation to invoke the interceptor
   */
  interceptionPoints: InterceptionPoint[];
  inputConfiguration?: InterceptorInputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayInterceptorConfigurationSchema: Schema<GatewayInterceptorConfiguration> =
  s.object<GatewayInterceptorConfiguration>(
    {
      interceptor: interceptorConfigurationSchema,
      interceptionPoints: s.array(s.lazy(() => interceptionPointSchema)),
      inputConfiguration: s.optional(s.lazy(() => interceptorInputConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
