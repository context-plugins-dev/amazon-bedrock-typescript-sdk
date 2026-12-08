import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionSchema,
  type AutomatedReasoningPolicyDefinition,
} from "./automated-reasoning-policy-definition.js";

export type ExportAutomatedReasoningPolicyVersionResponse = {
  policyDefinition: AutomatedReasoningPolicyDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportAutomatedReasoningPolicyVersionResponseSchema: Schema<ExportAutomatedReasoningPolicyVersionResponse> =
  s.object<ExportAutomatedReasoningPolicyVersionResponse>(
    {
      policyDefinition: automatedReasoningPolicyDefinitionSchema,
    },
    { additionalProperties: s.json() },
  );
