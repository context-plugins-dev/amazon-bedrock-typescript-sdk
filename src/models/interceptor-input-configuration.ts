import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interceptorPayloadFilterSchema,
  type InterceptorPayloadFilter,
} from "./interceptor-payload-filter.js";

export type InterceptorInputConfiguration = {
  /**
   * Indicates whether to pass request headers as input into the interceptor. When set to true,
   * request headers will be passed.
   */
  passRequestHeaders: boolean;
  payloadFilter?: InterceptorPayloadFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interceptorInputConfigurationSchema: Schema<InterceptorInputConfiguration> =
  s.object<InterceptorInputConfiguration>(
    {
      passRequestHeaders: s.boolean(),
      payloadFilter: s.optional(s.lazy(() => interceptorPayloadFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
