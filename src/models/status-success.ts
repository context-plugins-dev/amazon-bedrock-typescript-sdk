import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the tool execution. */
export const StatusSuccess = {
  Success: "success",
  Error: "error",
} as const;
export type StatusSuccess = (typeof StatusSuccess)[keyof typeof StatusSuccess] | (string & {});

export const statusSuccessSchema: EnumSchema<StatusSuccess> = s.enumOf<StatusSuccess>(StatusSuccess);
