import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionConfig = {
  /**
   * The number of minutes of inactivity after which an agent session is considered complete and
   * ready for evaluation. Default is 15 minutes.
   */
  sessionTimeoutMinutes: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionConfigSchema: Schema<SessionConfig> = s.object<SessionConfig>(
  {
    sessionTimeoutMinutes: s.int(),
  },
  { additionalProperties: s.json() },
);
