import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowExecutionContentSchema, type FlowExecutionContent } from "./flow-execution-content.js";

export type FlowInputField = {
  /** The name of the input field as defined in the flow's input schema. */
  name: string;
  /** Exactly one member is set. */
  content: FlowExecutionContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowInputFieldSchema: Schema<FlowInputField> = s.object<FlowInputField>(
  {
    name: s.string(),
    content: flowExecutionContentSchema,
  },
  { additionalProperties: s.json() },
);
