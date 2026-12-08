import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PolicyGenerationDetails = {
  /** The unique identifier for this policy generation request. */
  policyGenerationId: string;
  /** The unique identifier for this generated policy asset within the policy generation request. */
  policyGenerationAssetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyGenerationDetailsSchema: Schema<PolicyGenerationDetails> =
  s.object<PolicyGenerationDetails>(
    {
      policyGenerationId: s.string(),
      policyGenerationAssetId: s.string(),
    },
    { additionalProperties: s.json() },
  );
