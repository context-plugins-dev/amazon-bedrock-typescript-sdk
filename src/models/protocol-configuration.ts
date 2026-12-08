import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serverProtocolSchema, type ServerProtocol } from "./server-protocol.js";

export type ProtocolConfiguration = {
  /**
   * The server protocol for the agent runtime. This field specifies which protocol the agent
   * runtime uses to communicate with clients.
   */
  serverProtocol: ServerProtocol;
  /**
   * The port on which the agent server listens. The port must be between 8000 and 12000, excluding
   * the reserved port 8443. When this field is omitted, the default is 8080 for HTTP and AGUI, 8000
   * for MCP, and 9000 for A2A.
   */
  port?: number;
  /**
   * The path on which the agent server accepts requests. The path must begin with /. When this
   * field is omitted, the default is /invocations for HTTP and AGUI, /mcp for MCP, and / for A2A.
   */
  path?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const protocolConfigurationSchema: Schema<ProtocolConfiguration> = s.object<ProtocolConfiguration>(
  {
    serverProtocol: serverProtocolSchema,
    port: s.optional(s.int()),
    path: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
