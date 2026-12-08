import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionTraceIds = {
  /** The unique identifier of the session that contains the traces to evaluate. */
  sessionId: string;
  /** The list of trace IDs within the session to evaluate. */
  traceIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionTraceIdsSchema: Schema<SessionTraceIds> = s.object<SessionTraceIds>(
  {
    sessionId: s.string(),
    traceIds: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
