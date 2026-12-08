import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { searchTypeSchema, type SearchType } from "./search-type.js";
import { sessionConfigurationSchema, type SessionConfiguration } from "./session-configuration.js";
import { streamingConfigurationSchema, type StreamingConfiguration } from "./streaming-configuration.js";

export type McpGatewayConfiguration = {
  /**
   * The supported versions of the Model Context Protocol. This field specifies which versions of
   * the protocol the gateway can use.
   */
  supportedVersions?: string[];
  /**
   * The instructions for using the Model Context Protocol gateway. These instructions provide
   * guidance on how to interact with the gateway.
   */
  instructions?: string;
  /**
   * The search type for the Model Context Protocol gateway. This field specifies how the gateway
   * handles search operations.
   */
  searchType?: SearchType;
  sessionConfiguration?: SessionConfiguration;
  streamingConfiguration?: StreamingConfiguration;
  /**
   * Specifies whether the gateway disables pagination for the Model Context Protocol (MCP)
   * tools/list operation. When set to true, the gateway returns the complete list of tools in a
   * single response without a pagination cursor. When set to false or omitted, the gateway returns
   * tools in paginated responses. For information about changing this value on an existing gateway,
   * see UpdateGateway.
   */
  disableMcpListToolsPagination?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mcpGatewayConfigurationSchema: Schema<McpGatewayConfiguration> =
  s.object<McpGatewayConfiguration>(
    {
      supportedVersions: s.optional(s.array(s.string())),
      instructions: s.optional(s.string()),
      searchType: s.optional(s.lazy(() => searchTypeSchema)),
      sessionConfiguration: s.optional(s.lazy(() => sessionConfigurationSchema)),
      streamingConfiguration: s.optional(s.lazy(() => streamingConfigurationSchema)),
      disableMcpListToolsPagination: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
