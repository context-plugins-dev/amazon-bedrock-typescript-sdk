import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The error code that identifies the type of failure that occurred at the node. */
export const ErrorCode = {
  Validation: "VALIDATION",
  DependencyFailed: "DEPENDENCY_FAILED",
  BadGateway: "BAD_GATEWAY",
  InternalServer: "INTERNAL_SERVER",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
