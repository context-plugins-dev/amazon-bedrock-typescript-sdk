import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  invokeAgentRuntimeCommandStreamOutputSchema,
  type InvokeAgentRuntimeCommandStreamOutput,
} from "./invoke-agent-runtime-command-stream-output.js";

export type InvokeAgentRuntimeCommandResponse = {
  /** The unique identifier of the runtime session in which the command was executed. */
  runtimeSessionId?: string;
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
   * The HTTP status code of the response. A status code of 200 indicates a successful operation.
   * Other status codes indicate various error conditions.
   */
  statusCode?: number;
  /** Exactly one member is set. */
  stream: InvokeAgentRuntimeCommandStreamOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeAgentRuntimeCommandResponseSchema: Schema<InvokeAgentRuntimeCommandResponse> =
  s.object<InvokeAgentRuntimeCommandResponse>(
    {
      runtimeSessionId: s.optional(s.string()),
      traceId: s.optional(s.string()),
      traceParent: s.optional(s.string()),
      traceState: s.optional(s.string()),
      baggage: s.optional(s.string()),
      contentType: s.string(),
      statusCode: s.optional(s.int()),
      stream: invokeAgentRuntimeCommandStreamOutputSchema,
    },
    { additionalProperties: s.json() },
  );
