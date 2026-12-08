import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type BedrockAgentToolInputSchema = {
  /** A JSON object defining the input schema for the tool. */
  json?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentToolInputSchemaSchema: Schema<BedrockAgentToolInputSchema> =
  s.object<BedrockAgentToolInputSchema>(
    {
      json: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
