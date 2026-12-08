import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LifecycleConfiguration = {
  /**
   * Timeout in seconds for idle runtime sessions. When a session remains idle for this duration, it
   * will be automatically terminated. Default: 900 seconds (15 minutes).
   */
  idleRuntimeSessionTimeout?: number;
  /**
   * Maximum lifetime for the instance in seconds. Once reached, instances will be automatically
   * terminated and replaced. Default: 28800 seconds (8 hours).
   */
  maxLifetime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleConfigurationSchema: Schema<LifecycleConfiguration> = s.object<LifecycleConfiguration>(
  {
    idleRuntimeSessionTimeout: s.optional(s.int()),
    maxLifetime: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
