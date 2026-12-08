import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SatisfiedCondition = {
  /** The name of the condition that was satisfied. */
  conditionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const satisfiedConditionSchema: Schema<SatisfiedCondition> = s.object<SatisfiedCondition>(
  {
    conditionName: s.string(),
  },
  { additionalProperties: s.json() },
);
