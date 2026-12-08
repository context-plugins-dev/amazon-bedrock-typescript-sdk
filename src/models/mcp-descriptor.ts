import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serverDefinitionSchema, type ServerDefinition } from "./server-definition.js";
import { toolsDefinitionSchema, type ToolsDefinition } from "./tools-definition.js";

export type McpDescriptor = {
  server: ServerDefinition;
  tools: ToolsDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcpDescriptorSchema: Schema<McpDescriptor> = s.object<McpDescriptor>(
  {
    server: serverDefinitionSchema,
    tools: toolsDefinitionSchema,
  },
  { additionalProperties: s.json() },
);
