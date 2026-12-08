import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The server protocol for the agent runtime. This field specifies which protocol the agent runtime
 * uses to communicate with clients.
 */
export const ServerProtocol = {
  Mcp: "MCP",
  Http: "HTTP",
  A2A: "A2A",
  Agui: "AGUI",
} as const;
export type ServerProtocol = (typeof ServerProtocol)[keyof typeof ServerProtocol] | (string & {});

export const serverProtocolSchema: EnumSchema<ServerProtocol> = s.enumOf<ServerProtocol>(ServerProtocol);
