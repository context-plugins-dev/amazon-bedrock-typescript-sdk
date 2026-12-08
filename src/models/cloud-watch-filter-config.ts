import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionFilterConfigSchema, type SessionFilterConfig } from "./session-filter-config.js";
import { sessionTraceIdsSchema, type SessionTraceIds } from "./session-trace-ids.js";

export type CloudWatchFilterConfig = {
  /**
   * A list of specific session IDs to evaluate. If specified, only these sessions are included in
   * the evaluation.
   */
  sessionIds?: string[];
  timeRange?: SessionFilterConfig;
  /**
   * A list of session and trace ID pairs that restrict evaluation to specific traces within a
   * session. If specified, only the listed traces are evaluated instead of the entire session.
   */
  sessionTraceIds?: SessionTraceIds[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchFilterConfigSchema: Schema<CloudWatchFilterConfig> = s.object<CloudWatchFilterConfig>(
  {
    sessionIds: s.optional(s.array(s.string())),
    timeRange: s.optional(s.lazy(() => sessionFilterConfigSchema)),
    sessionTraceIds: s.optional(s.array(s.lazy(() => sessionTraceIdsSchema))),
  },
  { additionalProperties: s.json() },
);
