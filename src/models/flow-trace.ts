import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowTraceConditionNodeResultEventSchema,
  type FlowTraceConditionNodeResultEvent,
} from "./flow-trace-condition-node-result-event.js";
import {
  flowTraceDependencyEventSchema,
  type FlowTraceDependencyEvent,
} from "./flow-trace-dependency-event.js";
import {
  flowTraceNodeActionEventSchema,
  type FlowTraceNodeActionEvent,
} from "./flow-trace-node-action-event.js";
import {
  flowTraceNodeInputEventSchema,
  type FlowTraceNodeInputEvent,
} from "./flow-trace-node-input-event.js";
import {
  flowTraceNodeOutputEventSchema,
  type FlowTraceNodeOutputEvent,
} from "./flow-trace-node-output-event.js";

/** Exactly one member is set. */
export type FlowTrace = {
  nodeInputTrace?: FlowTraceNodeInputEvent;
  nodeOutputTrace?: FlowTraceNodeOutputEvent;
  conditionNodeResultTrace?: FlowTraceConditionNodeResultEvent;
  nodeActionTrace?: FlowTraceNodeActionEvent;
  nodeDependencyTrace?: FlowTraceDependencyEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceSchema: Schema<FlowTrace> = s.object<FlowTrace>(
  {
    nodeInputTrace: s.optional(s.lazy(() => flowTraceNodeInputEventSchema)),
    nodeOutputTrace: s.optional(s.lazy(() => flowTraceNodeOutputEventSchema)),
    conditionNodeResultTrace: s.optional(s.lazy(() => flowTraceConditionNodeResultEventSchema)),
    nodeActionTrace: s.optional(s.lazy(() => flowTraceNodeActionEventSchema)),
    nodeDependencyTrace: s.optional(s.lazy(() => flowTraceDependencyEventSchema)),
  },
  { additionalProperties: s.json() },
);
