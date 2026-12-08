import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enforcementModePolicyEnginesPoliciesRequestUpdatePolicySchema,
  type EnforcementModePolicyEnginesPoliciesRequestUpdatePolicy,
} from "./enforcement-mode-policy-engines-policies-request-update-policy.js";
import { policyDefinitionSchema, type PolicyDefinition } from "./policy-definition.js";
import { updatedDescriptionSchema, type UpdatedDescription } from "./updated-description.js";
import {
  validationModePolicyEnginesPoliciesRequestSchema,
  type ValidationModePolicyEnginesPoliciesRequest,
} from "./validation-mode-policy-engines-policies-request.js";

export type PolicyEnginesPoliciesRequestUpdatePolicy = {
  description?: UpdatedDescription;
  /** Exactly one member is set. */
  definition?: PolicyDefinition;
  /**
   * The validation mode for the policy update. Determines how Cedar analyzer validation results are
   * handled during policy updates. FAIL_ON_ANY_FINDINGS runs the Cedar analyzer and fails the
   * update if validation issues are detected, ensuring the policy conforms to the Cedar schema and
   * tool context. IGNORE_ALL_FINDINGS runs the Cedar analyzer but allows updates despite validation
   * warnings. Use FAIL_ON_ANY_FINDINGS to ensure policy correctness during updates, especially when
   * modifying policy logic or conditions.
   */
  validationMode?: ValidationModePolicyEnginesPoliciesRequest;
  /**
   * The enforcement mode for the policy. Run this policy in LOG_ONLY mode to collect data on how it
   * affects your application. Once you are satisfied with the data gathered, switch the policy to
   * ACTIVE. If you omit this field, the policy's existing enforcement mode is unchanged.
   */
  enforcementMode?: EnforcementModePolicyEnginesPoliciesRequestUpdatePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyEnginesPoliciesRequestUpdatePolicySchema: Schema<PolicyEnginesPoliciesRequestUpdatePolicy> =
  s.object<PolicyEnginesPoliciesRequestUpdatePolicy>(
    {
      description: s.optional(s.lazy(() => updatedDescriptionSchema)),
      definition: s.optional(s.lazy(() => policyDefinitionSchema)),
      validationMode: s.optional(s.lazy(() => validationModePolicyEnginesPoliciesRequestSchema)),
      enforcementMode: s.optional(
        s.lazy(() => enforcementModePolicyEnginesPoliciesRequestUpdatePolicySchema),
      ),
    },
    { additionalProperties: s.json() },
  );
