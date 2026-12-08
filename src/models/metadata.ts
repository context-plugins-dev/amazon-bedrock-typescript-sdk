import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { usageSchema, type Usage } from "./usage.js";

export type Metadata = {
  /** In the final response, startTime is the start time of the agent invocation operation. */
  startTime?: Date;
  /** In the final response, endTime is the end time of the agent invocation operation. */
  endTime?: Date;
  /**
   * The total execution time for the specific invocation being processed (model, knowledge base,
   * guardrail, agent collaborator, or code interpreter). It represents how long the individual
   * invocation took.
   */
  totalTimeMs?: number;
  /**
   * The total time it took for the agent to complete execution. This field is only set for the
   * final response.
   */
  operationTotalTimeMs?: number;
  /**
   * A unique identifier associated with the downstream invocation. This ID can be used for tracing,
   * debugging, and identifying specific invocations in customer logs or systems.
   */
  clientRequestId?: string;
  usage?: Usage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataSchema: Schema<Metadata> = s.object<Metadata>(
  {
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    totalTimeMs: s.optional(s.int()),
    operationTotalTimeMs: s.optional(s.int()),
    clientRequestId: s.optional(s.string()),
    usage: s.optional(s.lazy(() => usageSchema)),
  },
  { additionalProperties: s.json() },
);
