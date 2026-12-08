import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The level of detail in error messages returned when invoking the gateway. If the value is DEBUG,
 * granular exception messages are returned to help a user debug the gateway. If the value is
 * omitted, a generic error message is returned to the end user.
 */
export const ExceptionLevel = {
  Debug: "DEBUG",
} as const;
export type ExceptionLevel = (typeof ExceptionLevel)[keyof typeof ExceptionLevel] | (string & {});

export const exceptionLevelSchema: EnumSchema<ExceptionLevel> = s.enumOf<ExceptionLevel>(ExceptionLevel);
