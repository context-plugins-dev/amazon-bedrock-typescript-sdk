import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { satisfiedConditionSchema, type SatisfiedCondition } from "./satisfied-condition.js";

export type ConditionResultEvent = {
  /** The name of the condition node that evaluated the conditions. */
  nodeName: string;
  /** The timestamp when the condition evaluation occurred. */
  timestamp: Date;
  /** A list of conditions that were satisfied during the evaluation. */
  satisfiedConditions: SatisfiedCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionResultEventSchema: Schema<ConditionResultEvent> = s.object<ConditionResultEvent>(
  {
    nodeName: s.string(),
    timestamp: s.dateTime(),
    satisfiedConditions: s.array(s.lazy(() => satisfiedConditionSchema)),
  },
  { additionalProperties: s.json() },
);
