import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvokeAgentRuntimeResponse = {
  /** The identifier of the runtime session. */
  runtimeSessionId?: string;
  /**
   * The HTTPS endpoint that addresses this runtime session directly. This value is returned only
   * when the agent runtime is configured with allowed ports and direct runtime access is available
   * for the session. If this value is not present, use InvokeAgentRuntime to communicate with the
   * session.
   */
  sessionEndpointUrl?: string;
  /** The identifier of the MCP session. */
  mcpSessionId?: string;
  /** The version of the MCP protocol being used. */
  mcpProtocolVersion?: string;
  /** The trace identifier for request tracking. */
  traceId?: string;
  /** The parent trace information for distributed tracing. */
  traceParent?: string;
  /** The trace state information for distributed tracing. */
  traceState?: string;
  /** Additional context information for distributed tracing. */
  baggage?: string;
  /**
   * The MIME type of the response data. This indicates how to interpret the response data. Common
   * values include application/json for JSON data.
   */
  contentType: string;
  /**
   * The response data from the agent runtime. The format of this data depends on the specific agent
   * configuration and the requested accept type. For most agents, this is a JSON object containing
   * the agent's response to the user's request.
   */
  response?: string;
  /**
   * The HTTP status code of the response. A status code of 200 indicates a successful operation.
   * Other status codes indicate various error conditions.
   */
  statusCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeAgentRuntimeResponseSchema: Schema<InvokeAgentRuntimeResponse> =
  s.object<InvokeAgentRuntimeResponse>(
    {
      runtimeSessionId: s.optional(s.string()),
      sessionEndpointUrl: s.optional(s.string()),
      mcpSessionId: s.optional(s.string()),
      mcpProtocolVersion: s.optional(s.string()),
      traceId: s.optional(s.string()),
      traceParent: s.optional(s.string()),
      traceState: s.optional(s.string()),
      baggage: s.optional(s.string()),
      contentType: s.string(),
      response: s.optional(s.string()),
      statusCode: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
