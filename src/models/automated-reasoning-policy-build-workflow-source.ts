import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyDefinitionSchema,
  type AutomatedReasoningPolicyDefinition,
} from "./automated-reasoning-policy-definition.js";
import {
  automatedReasoningPolicyWorkflowTypeContentSchema,
  type AutomatedReasoningPolicyWorkflowTypeContent,
} from "./automated-reasoning-policy-workflow-type-content.js";

export type AutomatedReasoningPolicyBuildWorkflowSource = {
  policyDefinition?: AutomatedReasoningPolicyDefinition;
  /** Exactly one member is set. */
  workflowContent?: AutomatedReasoningPolicyWorkflowTypeContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildWorkflowSourceSchema: Schema<AutomatedReasoningPolicyBuildWorkflowSource> =
  s.object<AutomatedReasoningPolicyBuildWorkflowSource>(
    {
      policyDefinition: s.optional(s.lazy(() => automatedReasoningPolicyDefinitionSchema)),
      workflowContent: s.optional(s.lazy(() => automatedReasoningPolicyWorkflowTypeContentSchema)),
    },
    { additionalProperties: s.json() },
  );
