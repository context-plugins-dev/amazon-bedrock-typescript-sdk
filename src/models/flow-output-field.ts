import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowExecutionContentSchema, type FlowExecutionContent } from "./flow-execution-content.js";

export type FlowOutputField = {
  /** The name of the output field as defined in the flow's output schema. */
  name: string;
  /** Exactly one member is set. */
  content: FlowExecutionContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowOutputFieldSchema: Schema<FlowOutputField> = s.object<FlowOutputField>(
  {
    name: s.string(),
    content: flowExecutionContentSchema,
  },
  { additionalProperties: s.json() },
);
