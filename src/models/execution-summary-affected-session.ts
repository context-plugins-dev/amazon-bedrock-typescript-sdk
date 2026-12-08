import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExecutionSummaryAffectedSession = {
  /** The unique identifier of the session. */
  sessionId: string;
  /** The approach taken by the agent during this session. */
  approachTaken: string;
  /** The final outcome of the session. */
  finalOutcome: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionSummaryAffectedSessionSchema: Schema<ExecutionSummaryAffectedSession> =
  s.object<ExecutionSummaryAffectedSession>(
    {
      sessionId: s.string(),
      approachTaken: s.string(),
      finalOutcome: s.string(),
    },
    { additionalProperties: s.json() },
  );
