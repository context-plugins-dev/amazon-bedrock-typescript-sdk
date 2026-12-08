import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dayOfWeekSchema, type DayOfWeek } from "./day-of-week.js";

export type WeeklySchedule = {
  /** The day of the week on which the weekly sync runs. */
  dayOfWeek: DayOfWeek;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const weeklyScheduleSchema: Schema<WeeklySchedule> = s.object<WeeklySchedule>(
  {
    dayOfWeek: dayOfWeekSchema,
  },
  { additionalProperties: s.json() },
);
