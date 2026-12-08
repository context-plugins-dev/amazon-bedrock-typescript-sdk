import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionFilterConfig = {
  /**
   * The start time of the time range. Only sessions with activity at or after this timestamp are
   * included.
   */
  startTime?: string;
  /**
   * The end time of the time range. Only sessions with activity before this timestamp are included.
   */
  endTime?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionFilterConfigSchema: Schema<SessionFilterConfig> = s.object<SessionFilterConfig>(
  {
    startTime: s.optional(s.string()),
    endTime: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
