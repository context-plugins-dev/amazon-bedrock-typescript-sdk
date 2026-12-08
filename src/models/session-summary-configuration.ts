import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionSummaryConfiguration = {
  /** Maximum number of recent session summaries to include in the agent's prompt context. */
  maxRecentSessions?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionSummaryConfigurationSchema: Schema<SessionSummaryConfiguration> =
  s.object<SessionSummaryConfiguration>(
    {
      maxRecentSessions: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
