import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dayOfMonthSchema, type DayOfMonth } from "./day-of-month.js";

export type MonthlySchedule = {
  /** Exactly one member is set. */
  dayOfMonth: DayOfMonth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const monthlyScheduleSchema: Schema<MonthlySchedule> = s.object<MonthlySchedule>(
  {
    dayOfMonth: dayOfMonthSchema,
  },
  { additionalProperties: s.json() },
);
