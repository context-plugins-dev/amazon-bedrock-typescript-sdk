import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessEndpointSchema, type HarnessEndpoint } from "./harness-endpoint.js";

export type DeleteHarnessEndpointResponse = {
  endpoint: HarnessEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteHarnessEndpointResponseSchema: Schema<DeleteHarnessEndpointResponse> =
  s.object<DeleteHarnessEndpointResponse>(
    {
      endpoint: harnessEndpointSchema,
    },
    { additionalProperties: s.json() },
  );
