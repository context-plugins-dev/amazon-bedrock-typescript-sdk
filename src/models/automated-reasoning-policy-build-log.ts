import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyBuildLogEntrySchema,
  type AutomatedReasoningPolicyBuildLogEntry,
} from "./automated-reasoning-policy-build-log-entry.js";

export type AutomatedReasoningPolicyBuildLog = {
  /**
   * A list of log entries documenting each step in the policy build process, including timestamps,
   * status, and detailed messages.
   */
  entries: AutomatedReasoningPolicyBuildLogEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyBuildLogSchema: Schema<AutomatedReasoningPolicyBuildLog> =
  s.object<AutomatedReasoningPolicyBuildLog>(
    {
      entries: s.array(s.lazy(() => automatedReasoningPolicyBuildLogEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
