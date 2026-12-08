import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  circuitBreakerConfigurationSchema,
  type CircuitBreakerConfiguration,
} from "./circuit-breaker-configuration.js";
import { fallbackTargetSchema, type FallbackTarget } from "./fallback-target.js";
import { fallbackTriggersSchema, type FallbackTriggers } from "./fallback-triggers.js";

export type Fallback = {
  triggerOn?: FallbackTriggers;
  /**
   * The maximum time, in milliseconds, from sending the request to the route's target until the
   * first byte of the response body arrives. If the time expires, the gateway abandons the request
   * and treats it as a FIRST_BYTE_TIMEOUT error. If you don't specify a value, no timeout is
   * enforced.
   */
  firstByteTimeoutMilliseconds?: number;
  circuitBreaker?: CircuitBreakerConfiguration;
  /**
   * The ordered list of fallback targets. The gateway tries each target in order until a response
   * doesn't match that target's triggers, and returns that response to the caller. If every target
   * fails, the gateway returns the last response. You can specify up to two fallback targets. Each
   * combination of target and model, including the route's target, can appear only once.
   */
  targetFallback: FallbackTarget[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fallbackSchema: Schema<Fallback> = s.object<Fallback>(
  {
    triggerOn: s.optional(s.lazy(() => fallbackTriggersSchema)),
    firstByteTimeoutMilliseconds: s.optional(s.int()),
    circuitBreaker: s.optional(s.lazy(() => circuitBreakerConfigurationSchema)),
    targetFallback: s.array(s.lazy(() => fallbackTargetSchema)),
  },
  { additionalProperties: s.json() },
);
