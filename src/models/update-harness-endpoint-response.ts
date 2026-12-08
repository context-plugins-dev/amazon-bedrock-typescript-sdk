import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessEndpointSchema, type HarnessEndpoint } from "./harness-endpoint.js";

export type UpdateHarnessEndpointResponse = {
  endpoint: HarnessEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateHarnessEndpointResponseSchema: Schema<UpdateHarnessEndpointResponse> =
  s.object<UpdateHarnessEndpointResponse>(
    {
      endpoint: harnessEndpointSchema,
    },
    { additionalProperties: s.json() },
  );
