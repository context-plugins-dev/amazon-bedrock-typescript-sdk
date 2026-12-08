import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ToolResultBlockDelta = {
  /** The reasoning the model used to return the output. */
  text?: string;
  /** The JSON schema for the tool result content block. see JSON Schema Reference. */
  json?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolResultBlockDeltaSchema: Schema<ToolResultBlockDelta> = s.object<ToolResultBlockDelta>(
  {
    text: s.optional(s.string()),
    json: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
