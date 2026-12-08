import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The ownership type of the guardrail, indicating whether it is owned by the requesting account or
 * is a cross-account guardrail shared from another AWS account.
 */
export const GuardrailOwnership = {
  Self: "SELF",
  CrossAccount: "CROSS_ACCOUNT",
} as const;
export type GuardrailOwnership = (typeof GuardrailOwnership)[keyof typeof GuardrailOwnership] | (string & {});

export const guardrailOwnershipSchema: EnumSchema<GuardrailOwnership> =
  s.enumOf<GuardrailOwnership>(GuardrailOwnership);
