import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceLifecycleConfiguration = {
  /**
   * The number of seconds an instance can remain idle before it is stopped. An instance is
   * considered idle when all of its agents are idle. The default is 900 seconds (15 minutes).
   */
  idleInstanceTimeout?: number;
  /**
   * The maximum lifetime of an instance, in seconds. When an instance reaches this limit, the
   * service terminates it regardless of activity. The default is 28800 seconds (8 hours). The
   * maximum is 1209600 seconds (14 days).
   */
  maxLifetime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceLifecycleConfigurationSchema: Schema<InstanceLifecycleConfiguration> =
  s.object<InstanceLifecycleConfiguration>(
    {
      idleInstanceTimeout: s.optional(s.int()),
      maxLifetime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
