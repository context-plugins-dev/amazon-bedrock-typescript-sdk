import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultipleNodeInputConnectionsFlowValidationDetails = {
  /** The name of the node containing the input with multiple connections. */
  node: string;
  /** The name of the input with multiple connections to it. */
  input: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multipleNodeInputConnectionsFlowValidationDetailsSchema: Schema<MultipleNodeInputConnectionsFlowValidationDetails> =
  s.object<MultipleNodeInputConnectionsFlowValidationDetails>(
    {
      node: s.string(),
      input: s.string(),
    },
    { additionalProperties: s.json() },
  );
