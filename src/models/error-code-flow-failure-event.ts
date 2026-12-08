import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code that identifies the type of failure that occurred. */
export const ErrorCodeFlowFailureEvent = {
  Validation: "VALIDATION",
  InternalServer: "INTERNAL_SERVER",
  NodeExecutionFailed: "NODE_EXECUTION_FAILED",
} as const;
export type ErrorCodeFlowFailureEvent =
  | (typeof ErrorCodeFlowFailureEvent)[keyof typeof ErrorCodeFlowFailureEvent]
  | (string & {});

export const errorCodeFlowFailureEventSchema: EnumSchema<ErrorCodeFlowFailureEvent> =
  s.enumOf<ErrorCodeFlowFailureEvent>(ErrorCodeFlowFailureEvent);
