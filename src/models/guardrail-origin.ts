import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const GuardrailOrigin = {
  Request: "REQUEST",
  AccountEnforced: "ACCOUNT_ENFORCED",
  OrganizationEnforced: "ORGANIZATION_ENFORCED",
} as const;
export type GuardrailOrigin = (typeof GuardrailOrigin)[keyof typeof GuardrailOrigin] | (string & {});

export const guardrailOriginSchema: EnumSchema<GuardrailOrigin> = s.enumOf<GuardrailOrigin>(GuardrailOrigin);
