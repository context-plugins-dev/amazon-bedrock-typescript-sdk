import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the memory strategy. */
export const StatusMemoryStrategy = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StatusMemoryStrategy =
  | (typeof StatusMemoryStrategy)[keyof typeof StatusMemoryStrategy]
  | (string & {});

export const statusMemoryStrategySchema: EnumSchema<StatusMemoryStrategy> =
  s.enumOf<StatusMemoryStrategy>(StatusMemoryStrategy);
