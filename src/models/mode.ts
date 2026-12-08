import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The enforcement mode for the policy engine. Valid values include: LOG_ONLY - The policy engine
 * evaluates each action against your policies and adds traces on whether tool calls would be
 * allowed or denied, but does not enforce the decision. Use this mode to test and validate policies
 * before enabling enforcement. ENFORCE - The policy engine evaluates actions against your policies
 * and enforces decisions by allowing or denying agent operations. Test and validate policies in
 * LOG_ONLY mode before enabling enforcement to avoid unintended denials or adversely affecting
 * production traffic.
 */
export const Mode = {
  LogOnly: "LOG_ONLY",
  Enforce: "ENFORCE",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
