import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyScenarioSchema,
  type AutomatedReasoningPolicyScenario,
} from "./automated-reasoning-policy-scenario.js";

export type GetAutomatedReasoningPolicyNextScenarioResponse = {
  /** The Amazon Resource Name (ARN) of the Automated Reasoning policy. */
  policyArn: string;
  scenario?: AutomatedReasoningPolicyScenario;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAutomatedReasoningPolicyNextScenarioResponseSchema: Schema<GetAutomatedReasoningPolicyNextScenarioResponse> =
  s.object<GetAutomatedReasoningPolicyNextScenarioResponse>(
    {
      policyArn: s.string(),
      scenario: s.optional(s.lazy(() => automatedReasoningPolicyScenarioSchema)),
    },
    { additionalProperties: s.json() },
  );
