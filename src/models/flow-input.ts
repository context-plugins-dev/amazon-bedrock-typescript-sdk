import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowInputContentSchema, type FlowInputContent } from "./flow-input-content.js";

export type FlowInput = {
  /** The name of the flow input node that begins the prompt flow. */
  nodeName: string;
  /** The name of the output from the flow input node that begins the prompt flow. */
  nodeOutputName?: string;
  /** Exactly one member is set. */
  content: FlowInputContent;
  /** The name of the input from the flow input node. */
  nodeInputName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowInputSchema: Schema<FlowInput> = s.object<FlowInput>(
  {
    nodeName: s.string(),
    nodeOutputName: s.optional(s.string()),
    content: flowInputContentSchema,
    nodeInputName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
