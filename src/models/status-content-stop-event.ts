import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The final status of the command execution. Valid values are COMPLETED for successful completion
 * or TIMED_OUT if the command exceeded the specified timeout.
 */
export const StatusContentStopEvent = {
  Completed: "COMPLETED",
  TimedOut: "TIMED_OUT",
} as const;
export type StatusContentStopEvent =
  | (typeof StatusContentStopEvent)[keyof typeof StatusContentStopEvent]
  | (string & {});

export const statusContentStopEventSchema: EnumSchema<StatusContentStopEvent> =
  s.enumOf<StatusContentStopEvent>(StatusContentStopEvent);
