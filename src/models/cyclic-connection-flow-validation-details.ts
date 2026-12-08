import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CyclicConnectionFlowValidationDetails = {
  /** The name of the connection that causes the cycle in the flow. */
  connection: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cyclicConnectionFlowValidationDetailsSchema: Schema<CyclicConnectionFlowValidationDetails> =
  s.object<CyclicConnectionFlowValidationDetails>(
    {
      connection: s.string(),
    },
    { additionalProperties: s.json() },
  );
