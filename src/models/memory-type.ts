import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MemoryType = {
  SessionSummary: "SESSION_SUMMARY",
} as const;
export type MemoryType = (typeof MemoryType)[keyof typeof MemoryType] | (string & {});

export const memoryTypeSchema: EnumSchema<MemoryType> = s.enumOf<MemoryType>(MemoryType);
