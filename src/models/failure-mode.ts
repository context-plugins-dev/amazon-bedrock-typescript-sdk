import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The failure mode that determines how the gateway handles requests when Amazon Web Services WAF is
 * unreachable or times out. Valid values include: FAIL_CLOSE - The gateway blocks requests when
 * Amazon Web Services WAF cannot be evaluated. FAIL_OPEN - The gateway allows requests when Amazon
 * Web Services WAF cannot be evaluated.
 */
export const FailureMode = {
  FailClose: "FAIL_CLOSE",
  FailOpen: "FAIL_OPEN",
} as const;
export type FailureMode = (typeof FailureMode)[keyof typeof FailureMode] | (string & {});

export const failureModeSchema: EnumSchema<FailureMode> = s.enumOf<FailureMode>(FailureMode);
