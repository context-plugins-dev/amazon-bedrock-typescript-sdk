import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cedarPolicySchema, type CedarPolicy } from "./cedar-policy.js";
import { policyGenerationDetailsSchema, type PolicyGenerationDetails } from "./policy-generation-details.js";
import { policyStatementSchema, type PolicyStatement } from "./policy-statement.js";

/** Exactly one member is set. */
export type PolicyDefinition = {
  cedar?: CedarPolicy;
  policyGeneration?: PolicyGenerationDetails;
  policy?: PolicyStatement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyDefinitionSchema: Schema<PolicyDefinition> = s.object<PolicyDefinition>(
  {
    cedar: s.optional(s.lazy(() => cedarPolicySchema)),
    policyGeneration: s.optional(s.lazy(() => policyGenerationDetailsSchema)),
    policy: s.optional(s.lazy(() => policyStatementSchema)),
  },
  { additionalProperties: s.json() },
);
