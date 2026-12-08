import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimeBasedTriggerInput = {
  /** Idle session timeout (seconds) that triggers memory processing. */
  idleSessionTimeout?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeBasedTriggerInputSchema: Schema<TimeBasedTriggerInput> = s.object<TimeBasedTriggerInput>(
  {
    idleSessionTimeout: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
