import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionResultEventSchema, type ConditionResultEvent } from "./condition-result-event.js";
import { flowExecutionInputEventSchema, type FlowExecutionInputEvent } from "./flow-execution-input-event.js";
import {
  flowExecutionOutputEventSchema,
  type FlowExecutionOutputEvent,
} from "./flow-execution-output-event.js";
import { flowFailureEventSchema, type FlowFailureEvent } from "./flow-failure-event.js";
import { nodeActionEventSchema, type NodeActionEvent } from "./node-action-event.js";
import { nodeDependencyEventSchema, type NodeDependencyEvent } from "./node-dependency-event.js";
import { nodeFailureEventSchema, type NodeFailureEvent } from "./node-failure-event.js";
import { nodeInputEventSchema, type NodeInputEvent } from "./node-input-event.js";
import { nodeOutputEventSchema, type NodeOutputEvent } from "./node-output-event.js";

/** Exactly one member is set. */
export type FlowExecutionEvent = {
  flowInputEvent?: FlowExecutionInputEvent;
  flowOutputEvent?: FlowExecutionOutputEvent;
  nodeInputEvent?: NodeInputEvent;
  nodeOutputEvent?: NodeOutputEvent;
  conditionResultEvent?: ConditionResultEvent;
  nodeFailureEvent?: NodeFailureEvent;
  flowFailureEvent?: FlowFailureEvent;
  nodeActionEvent?: NodeActionEvent;
  nodeDependencyEvent?: NodeDependencyEvent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowExecutionEventSchema: Schema<FlowExecutionEvent> = s.object<FlowExecutionEvent>(
  {
    flowInputEvent: s.optional(s.lazy(() => flowExecutionInputEventSchema)),
    flowOutputEvent: s.optional(s.lazy(() => flowExecutionOutputEventSchema)),
    nodeInputEvent: s.optional(s.lazy(() => nodeInputEventSchema)),
    nodeOutputEvent: s.optional(s.lazy(() => nodeOutputEventSchema)),
    conditionResultEvent: s.optional(s.lazy(() => conditionResultEventSchema)),
    nodeFailureEvent: s.optional(s.lazy(() => nodeFailureEventSchema)),
    flowFailureEvent: s.optional(s.lazy(() => flowFailureEventSchema)),
    nodeActionEvent: s.optional(s.lazy(() => nodeActionEventSchema)),
    nodeDependencyEvent: s.optional(s.lazy(() => nodeDependencyEventSchema)),
  },
  { additionalProperties: s.json() },
);
