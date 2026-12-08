import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowInputFieldSchema, type FlowInputField } from "./flow-input-field.js";

export type FlowExecutionInputEvent = {
  /** The name of the node that receives the inputs. */
  nodeName: string;
  /** The timestamp when the inputs are provided. */
  timestamp: Date;
  /** A list of input fields provided to the flow. */
  fields: FlowInputField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowExecutionInputEventSchema: Schema<FlowExecutionInputEvent> =
  s.object<FlowExecutionInputEvent>(
    {
      nodeName: s.string(),
      timestamp: s.dateTime(),
      fields: s.array(s.lazy(() => flowInputFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
