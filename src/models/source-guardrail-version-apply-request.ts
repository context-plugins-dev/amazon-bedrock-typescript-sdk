import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The source of data used in the request to apply the guardrail. */
export const SourceGuardrailVersionApplyRequest = {
  Input: "INPUT",
  Output: "OUTPUT",
} as const;
export type SourceGuardrailVersionApplyRequest =
  | (typeof SourceGuardrailVersionApplyRequest)[keyof typeof SourceGuardrailVersionApplyRequest]
  | (string & {});

export const sourceGuardrailVersionApplyRequestSchema: EnumSchema<SourceGuardrailVersionApplyRequest> =
  s.enumOf<SourceGuardrailVersionApplyRequest>(SourceGuardrailVersionApplyRequest);
