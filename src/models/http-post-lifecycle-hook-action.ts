import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpPostLifecycleHookAction = {
  /** The path in the agent's container that AgentCore Runtime sends the POST request to. */
  path: string;
  /**
   * The port in the agent's container that AgentCore Runtime sends the POST request to. If you
   * don't specify a port, the default is the runtime's server port: the port in the protocol
   * configuration if one is set, otherwise the protocol's default port.
   */
  port?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpPostLifecycleHookActionSchema: Schema<HttpPostLifecycleHookAction> =
  s.object<HttpPostLifecycleHookAction>(
    {
      path: s.string(),
      port: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
