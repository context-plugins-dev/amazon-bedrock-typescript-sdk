import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionConfiguration = {
  /**
   * The session timeout in seconds. After this timeout, the session expires and subsequent requests
   * to this session will receive an error. The minimum value is 900 seconds (15 minutes), the
   * maximum value is 28800 seconds (8 hours), and the default value is 3600 seconds (1 hour).
   */
  sessionTimeoutInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionConfigurationSchema: Schema<SessionConfiguration> = s.object<SessionConfiguration>(
  {
    sessionTimeoutInSeconds: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
