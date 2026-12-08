import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowResponseStreamSchema, type FlowResponseStream } from "./flow-response-stream.js";

export type InvokeFlowResponse = {
  /** Exactly one member is set. */
  responseStream: FlowResponseStream;
  /** The unique identifier for the current flow execution. */
  executionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeFlowResponseSchema: Schema<InvokeFlowResponse> = s.object<InvokeFlowResponse>(
  {
    responseStream: flowResponseStreamSchema,
    executionId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
