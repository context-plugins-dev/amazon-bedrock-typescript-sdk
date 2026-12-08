import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaDefinitionSchema, type SchemaDefinition } from "./schema-definition.js";

export type ToolDefinition = {
  /** The name of the tool. This name identifies the tool in the Model Context Protocol. */
  name: string;
  /**
   * The description of the tool. This description provides information about the purpose and usage
   * of the tool.
   */
  description: string;
  inputSchema: SchemaDefinition;
  outputSchema?: SchemaDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolDefinitionSchema: Schema<ToolDefinition> = s.object<ToolDefinition>(
  {
    name: s.string(),
    description: s.string(),
    inputSchema: schemaDefinitionSchema,
    outputSchema: s.optional(s.lazy(() => schemaDefinitionSchema)),
  },
  { additionalProperties: s.json() },
);
