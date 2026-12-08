import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HarnessesEndpointsRequestUpdateHarnessEndpoint = {
  /**
   * The harness version that the endpoint points to. If not specified, the existing value is
   * retained.
   */
  targetVersion?: string;
  /** A description of the endpoint. If not specified, the existing value is retained. */
  description?: string;
  /** A unique, case-sensitive identifier to ensure idempotency of the request. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessesEndpointsRequestUpdateHarnessEndpointSchema: Schema<HarnessesEndpointsRequestUpdateHarnessEndpoint> =
  s.object<HarnessesEndpointsRequestUpdateHarnessEndpoint>(
    {
      targetVersion: s.optional(s.string()),
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
