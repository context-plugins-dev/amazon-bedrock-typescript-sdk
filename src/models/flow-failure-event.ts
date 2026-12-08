import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeFlowFailureEventSchema,
  type ErrorCodeFlowFailureEvent,
} from "./error-code-flow-failure-event.js";

export type FlowFailureEvent = {
  /** The timestamp when the failure occurred. */
  timestamp: Date;
  /** The error code that identifies the type of failure that occurred. */
  errorCode: ErrorCodeFlowFailureEvent;
  /** A descriptive message that provides details about the failure. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowFailureEventSchema: Schema<FlowFailureEvent> = s.object<FlowFailureEvent>(
  {
    timestamp: s.dateTime(),
    errorCode: errorCodeFlowFailureEventSchema,
    errorMessage: s.string(),
  },
  { additionalProperties: s.json() },
);
