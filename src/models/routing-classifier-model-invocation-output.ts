import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataSchema, type Metadata } from "./metadata.js";
import { rawResponseSchema, type RawResponse } from "./raw-response.js";

export type RoutingClassifierModelInvocationOutput = {
  /** The invocation's trace ID. */
  traceId?: string;
  rawResponse?: RawResponse;
  metadata?: Metadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const routingClassifierModelInvocationOutputSchema: Schema<RoutingClassifierModelInvocationOutput> =
  s.object<RoutingClassifierModelInvocationOutput>(
    {
      traceId: s.optional(s.string()),
      rawResponse: s.optional(s.lazy(() => rawResponseSchema)),
      metadata: s.optional(s.lazy(() => metadataSchema)),
    },
    { additionalProperties: s.json() },
  );
