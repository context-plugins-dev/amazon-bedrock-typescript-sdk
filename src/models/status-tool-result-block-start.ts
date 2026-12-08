import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the tool result block. */
export const StatusToolResultBlockStart = {
  Success: "success",
  Error: "error",
} as const;
export type StatusToolResultBlockStart =
  | (typeof StatusToolResultBlockStart)[keyof typeof StatusToolResultBlockStart]
  | (string & {});

export const statusToolResultBlockStartSchema: EnumSchema<StatusToolResultBlockStart> =
  s.enumOf<StatusToolResultBlockStart>(StatusToolResultBlockStart);
