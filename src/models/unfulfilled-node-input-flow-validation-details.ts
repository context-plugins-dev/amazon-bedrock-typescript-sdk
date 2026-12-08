import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnfulfilledNodeInputFlowValidationDetails = {
  /** The name of the node containing the unfulfilled input. */
  node: string;
  /**
   * The name of the unfulfilled input. An input is unfulfilled if there are no data connections to
   * it.
   */
  input: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unfulfilledNodeInputFlowValidationDetailsSchema: Schema<UnfulfilledNodeInputFlowValidationDetails> =
  s.object<UnfulfilledNodeInputFlowValidationDetails>(
    {
      node: s.string(),
      input: s.string(),
    },
    { additionalProperties: s.json() },
  );
