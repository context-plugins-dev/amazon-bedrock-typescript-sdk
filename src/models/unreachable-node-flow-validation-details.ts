import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnreachableNodeFlowValidationDetails = {
  /** The name of the unreachable node. */
  node: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unreachableNodeFlowValidationDetailsSchema: Schema<UnreachableNodeFlowValidationDetails> =
  s.object<UnreachableNodeFlowValidationDetails>(
    {
      node: s.string(),
    },
    { additionalProperties: s.json() },
  );
