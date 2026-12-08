import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlowTraceNodeActionEvent = {
  /** The name of the node that called the operation. */
  nodeName: string;
  /** The date and time that the operation was called. */
  timestamp: Date;
  /** The ID of the request that the node made to the operation. */
  requestId: string;
  /** The name of the service that the node called. */
  serviceName: string;
  /** The name of the operation that the node called. */
  operationName: string;
  /** The request payload sent to the downstream service. */
  operationRequest?: Record<string, unknown>;
  /** The response payload received from the downstream service. */
  operationResponse?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowTraceNodeActionEventSchema: Schema<FlowTraceNodeActionEvent> =
  s.object<FlowTraceNodeActionEvent>(
    {
      nodeName: s.string(),
      timestamp: s.dateTime(),
      requestId: s.string(),
      serviceName: s.string(),
      operationName: s.string(),
      operationRequest: s.optional(s.record(s.string(), s.unknown())),
      operationResponse: s.optional(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
