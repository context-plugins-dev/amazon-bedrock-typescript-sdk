import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { listingModeSchema, type ListingMode } from "./listing-mode.js";
import {
  mcpToolSchemaConfigurationSchema,
  type McpToolSchemaConfiguration,
} from "./mcp-tool-schema-configuration.js";

export type McpServerTargetConfiguration = {
  /** The endpoint for the MCP server target configuration. */
  endpoint: string;
  /** Exactly one member is set. */
  mcpToolSchema?: McpToolSchemaConfiguration;
  /**
   * The listing mode for the MCP server target configuration. MCP resources for default targets are
   * cached at the control plane for faster access. MCP resources for dynamic targets will be
   * dynamically retrieved when listing tools.
   */
  listingMode?: ListingMode;
  /**
   * Priority for resolving MCP server targets with shared resource URIs. Lower values take
   * precedence. Defaults to 1000 when not set.
   */
  resourcePriority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcpServerTargetConfigurationSchema: Schema<McpServerTargetConfiguration> =
  s.object<McpServerTargetConfiguration>(
    {
      endpoint: s.string(),
      mcpToolSchema: s.optional(s.lazy(() => mcpToolSchemaConfigurationSchema)),
      listingMode: s.optional(s.lazy(() => listingModeSchema)),
      resourcePriority: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
