import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorSchema, type Error } from "./error.js";

export type FlowExecutionError = {
  /** The name of the node in the flow where the error occurred (if applicable). */
  nodeName?: string;
  /** The error code for the type of error that occurred. */
  error?: Error;
  /** A descriptive message that provides details about the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowExecutionErrorSchema: Schema<FlowExecutionError> = s.object<FlowExecutionError>(
  {
    nodeName: s.optional(s.string()),
    error: s.optional(s.lazy(() => errorSchema)),
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
