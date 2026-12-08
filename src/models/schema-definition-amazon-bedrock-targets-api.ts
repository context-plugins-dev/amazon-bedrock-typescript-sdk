import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchemaDefinitionSchema, type TypeSchemaDefinition } from "./type-schema-definition.js";

export type SchemaDefinitionAmazonBedrockTargetsApi = {
  /** The type of the schema definition. This field specifies the data type of the schema. */
  type: TypeSchemaDefinition;
  /** The properties of the schema definition. These properties define the fields in the schema. */
  properties?: Record<string, SchemaDefinitionAmazonBedrockTargetsApi>;
  /**
   * The required fields in the schema definition. These fields must be provided when using the
   * schema.
   */
  required?: string[];
  items?: SchemaDefinitionAmazonBedrockTargetsApi;
  /**
   * The description of the schema definition. This description provides information about the
   * purpose and usage of the schema.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaDefinitionAmazonBedrockTargetsApiSchema: Schema<SchemaDefinitionAmazonBedrockTargetsApi> =
  s.object<SchemaDefinitionAmazonBedrockTargetsApi>(
    {
      type: typeSchemaDefinitionSchema,
      properties: s.optional(
        s.record(
          s.string(),
          s.lazy(() => schemaDefinitionAmazonBedrockTargetsApiSchema),
        ),
      ),
      required: s.optional(s.array(s.string())),
      items: s.optional(s.lazy(() => schemaDefinitionAmazonBedrockTargetsApiSchema)),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
