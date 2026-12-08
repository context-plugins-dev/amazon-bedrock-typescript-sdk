import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationStepPayloadSchema, type InvocationStepPayload } from "./invocation-step-payload.js";

export type SessionsInvocationStepsRequest = {
  /** The unique identifier (in UUID format) of the invocation to add the invocation step to. */
  invocationIdentifier: string;
  /** The timestamp for when the invocation step occurred. */
  invocationStepTime: Date;
  /** Exactly one member is set. */
  payload: InvocationStepPayload;
  /** The unique identifier of the invocation step in UUID format. */
  invocationStepId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsInvocationStepsRequestSchema: Schema<SessionsInvocationStepsRequest> =
  s.object<SessionsInvocationStepsRequest>(
    {
      invocationIdentifier: s.string(),
      invocationStepTime: s.dateTime(),
      payload: invocationStepPayloadSchema,
      invocationStepId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
