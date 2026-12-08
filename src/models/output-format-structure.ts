import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jsonSchemaDefinitionSchema, type JsonSchemaDefinition } from "./json-schema-definition.js";

/** Exactly one member is set. */
export type OutputFormatStructure = {
  jsonSchema?: JsonSchemaDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputFormatStructureSchema: Schema<OutputFormatStructure> = s.object<OutputFormatStructure>(
  {
    jsonSchema: s.optional(s.lazy(() => jsonSchemaDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
