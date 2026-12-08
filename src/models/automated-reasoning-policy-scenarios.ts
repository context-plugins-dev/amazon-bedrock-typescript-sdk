import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyScenarioSchema,
  type AutomatedReasoningPolicyScenario,
} from "./automated-reasoning-policy-scenario.js";

export type AutomatedReasoningPolicyScenarios = {
  /** Represents a collection of generated policy scenarios. */
  policyScenarios: AutomatedReasoningPolicyScenario[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyScenariosSchema: Schema<AutomatedReasoningPolicyScenarios> =
  s.object<AutomatedReasoningPolicyScenarios>(
    {
      policyScenarios: s.array(s.lazy(() => automatedReasoningPolicyScenarioSchema)),
    },
    { additionalProperties: s.json() },
  );
