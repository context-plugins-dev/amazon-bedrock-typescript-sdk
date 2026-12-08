import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowTraceConditionSchema, type FlowTraceCondition } from "./flow-trace-condition.js";

export type FlowTraceConditionNodeResultEvent = {
  /** The name of the condition node. */
  nodeName: string;
  /** The date and time that the trace was returned. */
  timestamp: Date;
  /** An array of objects containing information about the conditions that were satisfied. */
  satisfiedConditions: FlowTraceCondition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceConditionNodeResultEventSchema: Schema<FlowTraceConditionNodeResultEvent> =
  s.object<FlowTraceConditionNodeResultEvent>(
    {
      nodeName: s.string(),
      timestamp: s.dateTime(),
      satisfiedConditions: s.array(s.lazy(() => flowTraceConditionSchema)),
    },
    { additionalProperties: s.json() },
  );
