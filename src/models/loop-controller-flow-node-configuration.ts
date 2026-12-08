import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowConditionSchema, type FlowCondition } from "./flow-condition.js";

export type LoopControllerFlowNodeConfiguration = {
  continueCondition: FlowCondition;
  /**
   * Specifies the maximum number of times the DoWhile loop can iterate before the flow exits the
   * loop.
   */
  maxIterations?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loopControllerFlowNodeConfigurationSchema: Schema<LoopControllerFlowNodeConfiguration> =
  s.object<LoopControllerFlowNodeConfiguration>(
    {
      continueCondition: flowConditionSchema,
      maxIterations: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
