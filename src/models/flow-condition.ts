import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlowCondition = {
  /** A name for the condition that you can reference. */
  name: string;
  /**
   * Defines the condition. You must refer to at least one of the inputs in the condition. For more
   * information, expand the Condition node section in Node types in prompt flows.
   */
  expression?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowConditionSchema: Schema<FlowCondition> = s.object<FlowCondition>(
  {
    name: s.string(),
    expression: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
