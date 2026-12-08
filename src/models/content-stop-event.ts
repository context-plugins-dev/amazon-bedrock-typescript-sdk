import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusContentStopEventSchema, type StatusContentStopEvent } from "./status-content-stop-event.js";

export type ContentStopEvent = {
  /**
   * The exit code returned by the executed command. An exit code of 0 indicates successful
   * execution, -1 indicates a platform error, and values greater than 0 indicate command-specific
   * errors.
   */
  exitCode: number;
  /**
   * The final status of the command execution. Valid values are COMPLETED for successful completion
   * or TIMED_OUT if the command exceeded the specified timeout.
   */
  status: StatusContentStopEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contentStopEventSchema: Schema<ContentStopEvent> = s.object<ContentStopEvent>(
  {
    exitCode: s.int(),
    status: statusContentStopEventSchema,
  },
  { additionalProperties: s.json() },
);
