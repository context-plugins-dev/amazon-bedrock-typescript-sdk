import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the schema definition. This field specifies the data type of the schema. */
export const TypeSchemaDefinition = {
  String: "string",
  Number: "number",
  Object: "object",
  Array: "array",
  Boolean: "boolean",
  Integer: "integer",
} as const;
export type TypeSchemaDefinition =
  | (typeof TypeSchemaDefinition)[keyof typeof TypeSchemaDefinition]
  | (string & {});

export const typeSchemaDefinitionSchema: EnumSchema<TypeSchemaDefinition> =
  s.enumOf<TypeSchemaDefinition>(TypeSchemaDefinition);
