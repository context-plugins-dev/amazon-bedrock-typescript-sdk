import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionsInvocationStepsRequestListInvocationSteps = {
  /** The unique identifier (in UUID format) for the invocation to list invocation steps for. */
  invocationIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsInvocationStepsRequestListInvocationStepsSchema: Schema<SessionsInvocationStepsRequestListInvocationSteps> =
  s.object<SessionsInvocationStepsRequestListInvocationSteps>(
    {
      invocationIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
