import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSchema, type Finding } from "./finding.js";
import { policyDefinitionSchema, type PolicyDefinition } from "./policy-definition.js";

export type PolicyGenerationAsset = {
  /**
   * The unique identifier for this generated policy asset within the policy generation request.
   * This ID can be used to reference specific generated policy options when creating actual
   * policies from the generation results.
   */
  policyGenerationAssetId: string;
  /** Exactly one member is set. */
  definition?: PolicyDefinition;
  /**
   * The portion of the original natural language input that this generated policy asset addresses.
   * This helps users understand which part of their policy description was translated into this
   * specific Dogwood policy statement, enabling better policy selection and refinement. When a
   * single natural language input describes multiple authorization requirements, the generation
   * process creates separate policy assets for each requirement, with each asset's rawTextFragment
   * showing which requirement it addresses. Use this mapping to verify that all parts of your
   * natural language input were correctly transla
   */
  rawTextFragment: string;
  /**
   * Analysis findings and insights related to this specific generated policy asset. These findings
   * may include validation results, potential issues, or recommendations for improvement to help
   * users evaluate the quality and appropriateness of the generated policy.
   */
  findings: Finding[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const policyGenerationAssetSchema: Schema<PolicyGenerationAsset> = s.object<PolicyGenerationAsset>(
  {
    policyGenerationAssetId: s.string(),
    definition: s.optional(s.lazy(() => policyDefinitionSchema)),
    rawTextFragment: s.string(),
    findings: s.array(s.lazy(() => findingSchema)),
  },
  { additionalProperties: s.json() },
);
