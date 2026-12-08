import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";

export type NodeFailureEvent = {
  /** The name of the node where the failure occurred. */
  nodeName: string;
  /** The timestamp when the node failure occurred. */
  timestamp: Date;
  /** The error code that identifies the type of failure that occurred at the node. */
  errorCode: ErrorCode;
  /** A descriptive message that provides details about the node failure. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nodeFailureEventSchema: Schema<NodeFailureEvent> = s.object<NodeFailureEvent>(
  {
    nodeName: s.string(),
    timestamp: s.dateTime(),
    errorCode: errorCodeSchema,
    errorMessage: s.string(),
  },
  { additionalProperties: s.json() },
);
