import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowOutputContentSchema, type FlowOutputContent } from "./flow-output-content.js";
import {
  nodeTypeFlowOutputEventSchema,
  type NodeTypeFlowOutputEvent,
} from "./node-type-flow-output-event.js";

export type FlowOutputEvent = {
  /** The name of the flow output node that the output is from. */
  nodeName: string;
  /** The type of the node that the output is from. */
  nodeType: NodeTypeFlowOutputEvent;
  /** Exactly one member is set. */
  content: FlowOutputContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowOutputEventSchema: Schema<FlowOutputEvent> = s.object<FlowOutputEvent>(
  {
    nodeName: s.string(),
    nodeType: nodeTypeFlowOutputEventSchema,
    content: flowOutputContentSchema,
  },
  { additionalProperties: s.json() },
);
