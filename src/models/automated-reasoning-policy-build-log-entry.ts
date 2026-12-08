import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyAnnotationSchema,
  type AutomatedReasoningPolicyAnnotation,
} from "./automated-reasoning-policy-annotation.js";
import {
  automatedReasoningPolicyBuildStepSchema,
  type AutomatedReasoningPolicyBuildStep,
} from "./automated-reasoning-policy-build-step.js";
import {
  statusAutomatedReasoningPolicyBuildLogEntrySchema,
  type StatusAutomatedReasoningPolicyBuildLogEntry,
} from "./status-automated-reasoning-policy-build-log-entry.js";

export type AutomatedReasoningPolicyBuildLogEntry = {
  /** Exactly one member is set. */
  annotation: AutomatedReasoningPolicyAnnotation;
  /** The status of the build step (e.g., SUCCESS, FAILED, IN_PROGRESS). */
  status: StatusAutomatedReasoningPolicyBuildLogEntry;
  /**
   * Detailed information about the specific build steps that were executed, including any
   * sub-operations or transformations.
   */
  buildSteps: AutomatedReasoningPolicyBuildStep[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildLogEntrySchema: Schema<AutomatedReasoningPolicyBuildLogEntry> =
  s.object<AutomatedReasoningPolicyBuildLogEntry>(
    {
      annotation: automatedReasoningPolicyAnnotationSchema,
      status: statusAutomatedReasoningPolicyBuildLogEntrySchema,
      buildSteps: s.array(s.lazy(() => automatedReasoningPolicyBuildStepSchema)),
    },
    { additionalProperties: s.json() },
  );
