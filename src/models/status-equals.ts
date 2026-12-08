import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusEquals = {
  InProgress: "InProgress",
  Completed: "Completed",
  Failed: "Failed",
} as const;
export type StatusEquals = (typeof StatusEquals)[keyof typeof StatusEquals] | (string & {});

export const statusEqualsSchema: EnumSchema<StatusEquals> = s.enumOf<StatusEquals>(StatusEquals);
