import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  harnessRemoteMcpOutboundAuthSchema,
  type HarnessRemoteMcpOutboundAuth,
} from "./harness-remote-mcp-outbound-auth.js";

export type HarnessRemoteMcpConfig = {
  /** URL of the MCP endpoint. */
  url: string;
  /** Custom headers to include when connecting to the remote MCP server. */
  headers?: Record<string, string>;
  /** Exactly one member is set. */
  outboundAuth?: HarnessRemoteMcpOutboundAuth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessRemoteMcpConfigSchema: Schema<HarnessRemoteMcpConfig> = s.object<HarnessRemoteMcpConfig>(
  {
    url: s.string(),
    headers: s.optional(s.record(s.string(), s.string())),
    outboundAuth: s.optional(s.lazy(() => harnessRemoteMcpOutboundAuthSchema)),
  },
  { additionalProperties: s.json() },
);
