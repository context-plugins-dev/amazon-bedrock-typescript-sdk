import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessesEndpointsRequest = {
  /**
   * The name of the endpoint. Must start with a letter and contain only alphanumeric characters and
   * underscores.
   */
  endpointName: string;
  /** The harness version that the endpoint points to and serves invocations from. */
  targetVersion?: string;
  /** A description of the endpoint. */
  description?: string;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Tags to apply to the endpoint resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessesEndpointsRequestSchema: Schema<HarnessesEndpointsRequest> =
  s.object<HarnessesEndpointsRequest>(
    {
      endpointName: s.string(),
      targetVersion: s.optional(s.string()),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
