import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataSchema, type Metadata } from "./metadata.js";

export type FailureTrace = {
  /** The unique identifier of the trace. */
  traceId?: string;
  /** The reason the interaction failed. */
  failureReason?: string;
  /** The failure code for the trace. */
  failureCode?: number;
  metadata?: Metadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureTraceSchema: Schema<FailureTrace> = s.object<FailureTrace>(
  {
    traceId: s.optional(s.string()),
    failureReason: s.optional(s.string()),
    failureCode: s.optional(s.int()),
    metadata: s.optional(s.lazy(() => metadataSchema)),
  },
  { additionalProperties: s.json() },
);
