import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionsInvocationStepsRequestGetInvocationStep = {
  /** The unique identifier for the invocation in UUID format. */
  invocationIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsInvocationStepsRequestGetInvocationStepSchema: Schema<SessionsInvocationStepsRequestGetInvocationStep> =
  s.object<SessionsInvocationStepsRequestGetInvocationStep>(
    {
      invocationIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
