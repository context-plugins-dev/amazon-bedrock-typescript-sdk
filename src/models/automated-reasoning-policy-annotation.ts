import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyAddRuleAnnotationSchema,
  type AutomatedReasoningPolicyAddRuleAnnotation,
} from "./automated-reasoning-policy-add-rule-annotation.js";
import {
  automatedReasoningPolicyAddRuleFromNaturalLanguageAnnotationSchema,
  type AutomatedReasoningPolicyAddRuleFromNaturalLanguageAnnotation,
} from "./automated-reasoning-policy-add-rule-from-natural-language-annotation.js";
import {
  automatedReasoningPolicyAddTypeAnnotationSchema,
  type AutomatedReasoningPolicyAddTypeAnnotation,
} from "./automated-reasoning-policy-add-type-annotation.js";
import {
  automatedReasoningPolicyAddVariableAnnotationSchema,
  type AutomatedReasoningPolicyAddVariableAnnotation,
} from "./automated-reasoning-policy-add-variable-annotation.js";
import {
  automatedReasoningPolicyDeleteRuleAnnotationSchema,
  type AutomatedReasoningPolicyDeleteRuleAnnotation,
} from "./automated-reasoning-policy-delete-rule-annotation.js";
import {
  automatedReasoningPolicyDeleteTypeAnnotationSchema,
  type AutomatedReasoningPolicyDeleteTypeAnnotation,
} from "./automated-reasoning-policy-delete-type-annotation.js";
import {
  automatedReasoningPolicyDeleteVariableAnnotationSchema,
  type AutomatedReasoningPolicyDeleteVariableAnnotation,
} from "./automated-reasoning-policy-delete-variable-annotation.js";
import {
  automatedReasoningPolicyIngestContentAnnotationSchema,
  type AutomatedReasoningPolicyIngestContentAnnotation,
} from "./automated-reasoning-policy-ingest-content-annotation.js";
import {
  automatedReasoningPolicyUpdateFromRuleFeedbackAnnotationSchema,
  type AutomatedReasoningPolicyUpdateFromRuleFeedbackAnnotation,
} from "./automated-reasoning-policy-update-from-rule-feedback-annotation.js";
import {
  automatedReasoningPolicyUpdateFromScenarioFeedbackAnnotationSchema,
  type AutomatedReasoningPolicyUpdateFromScenarioFeedbackAnnotation,
} from "./automated-reasoning-policy-update-from-scenario-feedback-annotation.js";
import {
  automatedReasoningPolicyUpdateRuleAnnotationSchema,
  type AutomatedReasoningPolicyUpdateRuleAnnotation,
} from "./automated-reasoning-policy-update-rule-annotation.js";
import {
  automatedReasoningPolicyUpdateTypeAnnotationSchema,
  type AutomatedReasoningPolicyUpdateTypeAnnotation,
} from "./automated-reasoning-policy-update-type-annotation.js";
import {
  automatedReasoningPolicyUpdateVariableAnnotationSchema,
  type AutomatedReasoningPolicyUpdateVariableAnnotation,
} from "./automated-reasoning-policy-update-variable-annotation.js";

/** Exactly one member is set. */
export type AutomatedReasoningPolicyAnnotation = {
  addType?: AutomatedReasoningPolicyAddTypeAnnotation;
  updateType?: AutomatedReasoningPolicyUpdateTypeAnnotation;
  deleteType?: AutomatedReasoningPolicyDeleteTypeAnnotation;
  addVariable?: AutomatedReasoningPolicyAddVariableAnnotation;
  updateVariable?: AutomatedReasoningPolicyUpdateVariableAnnotation;
  deleteVariable?: AutomatedReasoningPolicyDeleteVariableAnnotation;
  addRule?: AutomatedReasoningPolicyAddRuleAnnotation;
  updateRule?: AutomatedReasoningPolicyUpdateRuleAnnotation;
  deleteRule?: AutomatedReasoningPolicyDeleteRuleAnnotation;
  addRuleFromNaturalLanguage?: AutomatedReasoningPolicyAddRuleFromNaturalLanguageAnnotation;
  updateFromRulesFeedback?: AutomatedReasoningPolicyUpdateFromRuleFeedbackAnnotation;
  updateFromScenarioFeedback?: AutomatedReasoningPolicyUpdateFromScenarioFeedbackAnnotation;
  ingestContent?: AutomatedReasoningPolicyIngestContentAnnotation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAnnotationSchema: Schema<AutomatedReasoningPolicyAnnotation> =
  s.object<AutomatedReasoningPolicyAnnotation>(
    {
      addType: s.optional(s.lazy(() => automatedReasoningPolicyAddTypeAnnotationSchema)),
      updateType: s.optional(s.lazy(() => automatedReasoningPolicyUpdateTypeAnnotationSchema)),
      deleteType: s.optional(s.lazy(() => automatedReasoningPolicyDeleteTypeAnnotationSchema)),
      addVariable: s.optional(s.lazy(() => automatedReasoningPolicyAddVariableAnnotationSchema)),
      updateVariable: s.optional(s.lazy(() => automatedReasoningPolicyUpdateVariableAnnotationSchema)),
      deleteVariable: s.optional(s.lazy(() => automatedReasoningPolicyDeleteVariableAnnotationSchema)),
      addRule: s.optional(s.lazy(() => automatedReasoningPolicyAddRuleAnnotationSchema)),
      updateRule: s.optional(s.lazy(() => automatedReasoningPolicyUpdateRuleAnnotationSchema)),
      deleteRule: s.optional(s.lazy(() => automatedReasoningPolicyDeleteRuleAnnotationSchema)),
      addRuleFromNaturalLanguage: s.optional(
        s.lazy(() => automatedReasoningPolicyAddRuleFromNaturalLanguageAnnotationSchema),
      ),
      updateFromRulesFeedback: s.optional(
        s.lazy(() => automatedReasoningPolicyUpdateFromRuleFeedbackAnnotationSchema),
      ),
      updateFromScenarioFeedback: s.optional(
        s.lazy(() => automatedReasoningPolicyUpdateFromScenarioFeedbackAnnotationSchema),
      ),
      ingestContent: s.optional(s.lazy(() => automatedReasoningPolicyIngestContentAnnotationSchema)),
    },
    { additionalProperties: s.json() },
  );
