import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ToolReference = {
  /** The type of tool reference. */
  type?: string;
  /**
   * The name of the tool. Must match the name of a tool declared in the top-level tool
   * configuration.
   */
  name?: string;
  /** The name of the MCP server that provides the tool. Required when referencing an MCP tool. */
  serverName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const toolReferenceSchema: Schema<ToolReference> = s.object<ToolReference>(
  {
    type: s.optional(s.string()),
    name: s.optional(s.string()),
    serverName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
