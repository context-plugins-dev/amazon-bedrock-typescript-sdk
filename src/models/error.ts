import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code for the type of error that occurred. */
export const Error = {
  ExecutionTimedOut: "ExecutionTimedOut",
} as const;
export type Error = (typeof Error)[keyof typeof Error] | (string & {});

export const errorSchema: EnumSchema<Error> = s.enumOf<Error>(Error);
