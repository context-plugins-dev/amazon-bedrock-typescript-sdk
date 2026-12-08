import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowConditionSchema, type FlowCondition } from "./flow-condition.js";

export type ConditionFlowNodeConfiguration = {
  /**
   * An array of conditions. Each member contains the name of a condition and an expression that
   * defines the condition.
   */
  conditions: FlowCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionFlowNodeConfigurationSchema: Schema<ConditionFlowNodeConfiguration> =
  s.object<ConditionFlowNodeConfiguration>(
    {
      conditions: s.array(s.lazy(() => flowConditionSchema)),
    },
    { additionalProperties: s.json() },
  );
