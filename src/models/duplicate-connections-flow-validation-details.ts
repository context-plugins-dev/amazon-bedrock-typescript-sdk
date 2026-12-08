import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DuplicateConnectionsFlowValidationDetails = {
  /** The name of the source node where the duplicate connection starts. */
  source: string;
  /** The name of the target node where the duplicate connection ends. */
  target: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const duplicateConnectionsFlowValidationDetailsSchema: Schema<DuplicateConnectionsFlowValidationDetails> =
  s.object<DuplicateConnectionsFlowValidationDetails>(
    {
      source: s.string(),
      target: s.string(),
    },
    { additionalProperties: s.json() },
  );
