import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type DayOfMonth = {
  /**
   * A specific day of the month, from 1 to 28. Values are capped at 28, so a monthly sync runs in
   * every month, including February.
   */
  dayNumber?: number;
  lastDayOfMonth?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dayOfMonthSchema: Schema<DayOfMonth> = s.object<DayOfMonth>(
  {
    dayNumber: s.optional(s.int()),
    lastDayOfMonth: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
