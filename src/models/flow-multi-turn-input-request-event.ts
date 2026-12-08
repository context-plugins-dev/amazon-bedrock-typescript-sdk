import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  flowMultiTurnInputContentSchema,
  type FlowMultiTurnInputContent,
} from "./flow-multi-turn-input-content.js";
import { nodeTypeSchema, type NodeType } from "./node-type.js";

export type FlowMultiTurnInputRequestEvent = {
  /** The name of the node in the flow that is requesting the input. */
  nodeName: string;
  /** The type of the node in the flow that is requesting the input. */
  nodeType: NodeType;
  /** Exactly one member is set. */
  content: FlowMultiTurnInputContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowMultiTurnInputRequestEventSchema: Schema<FlowMultiTurnInputRequestEvent> =
  s.object<FlowMultiTurnInputRequestEvent>(
    {
      nodeName: s.string(),
      nodeType: nodeTypeSchema,
      content: flowMultiTurnInputContentSchema,
    },
    { additionalProperties: s.json() },
  );
