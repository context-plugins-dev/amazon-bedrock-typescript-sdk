import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { invocationStepPayloadSchema, type InvocationStepPayload } from "./invocation-step-payload.js";

export type InvocationStep = {
  /** The unique identifier of the session containing the invocation step. */
  sessionId: string;
  /**
   * The unique identifier (in UUID format) for the invocation that includes the invocation step.
   */
  invocationId: string;
  /** The unique identifier (in UUID format) for the invocation step. */
  invocationStepId: string;
  /** The timestamp for when the invocation step was created. */
  invocationStepTime: Date;
  /** Exactly one member is set. */
  payload: InvocationStepPayload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invocationStepSchema: Schema<InvocationStep> = s.object<InvocationStep>(
  {
    sessionId: s.string(),
    invocationId: s.string(),
    invocationStepId: s.string(),
    invocationStepTime: s.dateTime(),
    payload: invocationStepPayloadSchema,
  },
  { additionalProperties: s.json() },
);
