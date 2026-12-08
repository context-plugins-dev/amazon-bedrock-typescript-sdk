import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchemaDefinitionSchema, type TypeSchemaDefinition } from "./type-schema-definition.js";

export type SchemaDefinition = {
  /** The type of the schema definition. This field specifies the data type of the schema. */
  type: TypeSchemaDefinition;
  /** The properties of the schema definition. These properties define the fields in the schema. */
  properties?: Record<string, SchemaDefinition>;
  /**
   * The required fields in the schema definition. These fields must be provided when using the
   * schema.
   */
  required?: string[];
  items?: SchemaDefinition;
  /**
   * The description of the schema definition. This description provides information about the
   * purpose and usage of the schema.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaDefinitionSchema: Schema<SchemaDefinition> = s.object<SchemaDefinition>(
  {
    type: typeSchemaDefinitionSchema,
    properties: s.optional(
      s.record(
        s.string(),
        s.lazy(() => schemaDefinitionSchema),
      ),
    ),
    required: s.optional(s.array(s.string())),
    items: s.optional(s.lazy(() => schemaDefinitionSchema)),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
