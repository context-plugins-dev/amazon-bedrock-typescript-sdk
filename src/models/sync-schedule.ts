import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monthlyScheduleSchema, type MonthlySchedule } from "./monthly-schedule.js";
import { weeklyScheduleSchema, type WeeklySchedule } from "./weekly-schedule.js";

/** Exactly one member is set. */
export type SyncSchedule = {
  daily?: Record<string, unknown>;
  weekly?: WeeklySchedule;
  monthly?: MonthlySchedule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syncScheduleSchema: Schema<SyncSchedule> = s.object<SyncSchedule>(
  {
    daily: s.optional(s.record(s.string(), s.unknown())),
    weekly: s.optional(s.lazy(() => weeklyScheduleSchema)),
    monthly: s.optional(s.lazy(() => monthlyScheduleSchema)),
  },
  { additionalProperties: s.json() },
);
