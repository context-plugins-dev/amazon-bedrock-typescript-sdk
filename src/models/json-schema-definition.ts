import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JsonSchemaDefinition = {
  /**
   * The JSON schema to constrain the model's output. For more information, see JSON Schema
   * Reference.
   */
  schema: string;
  /** The name of the JSON schema. */
  name?: string;
  /** A description of the JSON schema. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jsonSchemaDefinitionSchema: Schema<JsonSchemaDefinition> = s.object<JsonSchemaDefinition>(
  {
    schema: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
