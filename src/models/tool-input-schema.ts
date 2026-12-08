import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type ToolInputSchema = {
  /** The JSON schema for the tool. For more information, see JSON Schema Reference. */
  json?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolInputSchemaSchema: Schema<ToolInputSchema> = s.object<ToolInputSchema>(
  {
    json: s.optional(s.record(s.string(), s.unknown())),
  },
  { additionalProperties: s.json() },
);
