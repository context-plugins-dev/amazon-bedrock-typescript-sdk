import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyBuildStepContextSchema,
  type AutomatedReasoningPolicyBuildStepContext,
} from "./automated-reasoning-policy-build-step-context.js";
import {
  automatedReasoningPolicyBuildStepMessageSchema,
  type AutomatedReasoningPolicyBuildStepMessage,
} from "./automated-reasoning-policy-build-step-message.js";
import {
  automatedReasoningPolicyDefinitionElementSchema,
  type AutomatedReasoningPolicyDefinitionElement,
} from "./automated-reasoning-policy-definition-element.js";

export type AutomatedReasoningPolicyBuildStep = {
  /** Exactly one member is set. */
  context: AutomatedReasoningPolicyBuildStepContext;
  /** Exactly one member is set. */
  priorElement?: AutomatedReasoningPolicyDefinitionElement;
  /**
   * A list of messages generated during this build step, including informational messages,
   * warnings, and error details.
   */
  messages: AutomatedReasoningPolicyBuildStepMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildStepSchema: Schema<AutomatedReasoningPolicyBuildStep> =
  s.object<AutomatedReasoningPolicyBuildStep>(
    {
      context: automatedReasoningPolicyBuildStepContextSchema,
      priorElement: s.optional(s.lazy(() => automatedReasoningPolicyDefinitionElementSchema)),
      messages: s.array(s.lazy(() => automatedReasoningPolicyBuildStepMessageSchema)),
    },
    { additionalProperties: s.json() },
  );
