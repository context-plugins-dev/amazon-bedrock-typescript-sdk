import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlowTraceCondition = {
  /** The name of the condition. */
  conditionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceConditionSchema: Schema<FlowTraceCondition> = s.object<FlowTraceCondition>(
  {
    conditionName: s.string(),
  },
  { additionalProperties: s.json() },
);
