import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const EnabledMemoryType = {
  SessionSummary: "SESSION_SUMMARY",
} as const;
export type EnabledMemoryType = (typeof EnabledMemoryType)[keyof typeof EnabledMemoryType] | (string & {});

export const enabledMemoryTypeSchema: EnumSchema<EnabledMemoryType> =
  s.enumOf<EnabledMemoryType>(EnabledMemoryType);
