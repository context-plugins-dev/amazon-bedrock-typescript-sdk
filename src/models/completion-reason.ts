import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason that the flow completed. */
export const CompletionReason = {
  Success: "SUCCESS",
  InputRequired: "INPUT_REQUIRED",
} as const;
export type CompletionReason = (typeof CompletionReason)[keyof typeof CompletionReason] | (string & {});

export const completionReasonSchema: EnumSchema<CompletionReason> =
  s.enumOf<CompletionReason>(CompletionReason);
