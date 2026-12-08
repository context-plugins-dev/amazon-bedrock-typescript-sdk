import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updatedServerDefinitionSchema, type UpdatedServerDefinition } from "./updated-server-definition.js";
import { updatedToolsDefinitionSchema, type UpdatedToolsDefinition } from "./updated-tools-definition.js";

export type UpdatedMcpDescriptorFields = {
  server?: UpdatedServerDefinition;
  tools?: UpdatedToolsDefinition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updatedMcpDescriptorFieldsSchema: Schema<UpdatedMcpDescriptorFields> =
  s.object<UpdatedMcpDescriptorFields>(
    {
      server: s.optional(s.lazy(() => updatedServerDefinitionSchema)),
      tools: s.optional(s.lazy(() => updatedToolsDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
