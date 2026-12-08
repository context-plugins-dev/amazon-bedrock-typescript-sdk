import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionFindingSchema, type SessionFinding } from "./session-finding.js";

export type SampleSession = {
  /** The unique identifier of the session. */
  sessionId: string;
  /** The latest timestamp observed for the session in the batch evaluation input. */
  lastSeenAt?: string;
  /** The failures found in the session that belong to the insight or root cause, up to 10. */
  findings?: SessionFinding[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sampleSessionSchema: Schema<SampleSession> = s.object<SampleSession>(
  {
    sessionId: s.string(),
    lastSeenAt: s.optional(s.string()),
    findings: s.optional(s.array(s.lazy(() => sessionFindingSchema))),
  },
  { additionalProperties: s.json() },
);
