import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A reason code for a capacity provider that is not in the READY state. Use this code for
 * programmatic error handling.
 */
export const StatusCode = {
  ValidationError: "VALIDATION_ERROR",
  QuotaExceeded: "QUOTA_EXCEEDED",
  Throttled: "THROTTLED",
  InternalServerException: "INTERNAL_SERVER_EXCEPTION",
} as const;
export type StatusCode = (typeof StatusCode)[keyof typeof StatusCode] | (string & {});

export const statusCodeSchema: EnumSchema<StatusCode> = s.enumOf<StatusCode>(StatusCode);
