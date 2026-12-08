import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  enforcementModePolicyEnginesPoliciesRequestSchema,
  type EnforcementModePolicyEnginesPoliciesRequest,
} from "./enforcement-mode-policy-engines-policies-request.js";
import { policyDefinitionSchema, type PolicyDefinition } from "./policy-definition.js";
import { validationModeSchema, type ValidationMode } from "./validation-mode.js";

export type PolicyEnginesPoliciesRequest = {
  /**
   * The customer-assigned immutable name for the policy. Must be unique within the account. This
   * name is used for policy identification and cannot be changed after creation.
   */
  name: string;
  /** Exactly one member is set. */
  definition: PolicyDefinition;
  /**
   * A human-readable description of the policy's purpose and functionality (1-4,096 characters).
   * This helps policy administrators understand the policy's intent, business rules, and
   * operational scope. Use this field to document why the policy exists, what business requirement
   * it addresses, and any special considerations for maintenance. Clear descriptions are essential
   * for policy governance, auditing, and troubleshooting.
   */
  description?: string;
  /**
   * The validation mode for the policy creation. Determines how Cedar analyzer validation results
   * are handled during policy creation. FAIL_ON_ANY_FINDINGS (default) runs the Cedar analyzer to
   * validate the policy against the Cedar schema and tool context, failing creation if the analyzer
   * detects any validation issues to ensure strict conformance. IGNORE_ALL_FINDINGS runs the Cedar
   * analyzer but allows policy creation even if validation issues are detected, useful for testing
   * or when the policy schema is evolving. Use FAIL_ON_ANY_FINDINGS for production policies to
   * ensure correctness, and IGNORE_ALL_
   */
  validationMode?: ValidationMode;
  /**
   * The enforcement mode for the policy. Run this policy in LOG_ONLY mode to collect data on how it
   * affects your application. Once you are satisfied with the data gathered, switch the policy to
   * ACTIVE. Defaults to ACTIVE.
   */
  enforcementMode?: EnforcementModePolicyEnginesPoliciesRequest;
  /**
   * A unique, case-sensitive identifier to ensure the idempotency of the request. The Amazon Web
   * Services SDK automatically generates this token, so you don't need to provide it in most cases.
   * If you retry a request with the same client token, the service returns the same response
   * without creating a duplicate policy.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyEnginesPoliciesRequestSchema: Schema<PolicyEnginesPoliciesRequest> =
  s.object<PolicyEnginesPoliciesRequest>(
    {
      name: s.string(),
      definition: policyDefinitionSchema,
      description: s.optional(s.string()),
      validationMode: s.optional(s.lazy(() => validationModeSchema)),
      enforcementMode: s.optional(s.lazy(() => enforcementModePolicyEnginesPoliciesRequestSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
