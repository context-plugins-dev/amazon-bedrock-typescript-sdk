import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { harnessEndpointSchema, type HarnessEndpoint } from "./harness-endpoint.js";

export type ListHarnessEndpointsResponse = {
  /** The list of harness endpoints. */
  endpoints: HarnessEndpoint[];
  /** The token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listHarnessEndpointsResponseSchema: Schema<ListHarnessEndpointsResponse> =
  s.object<ListHarnessEndpointsResponse>(
    {
      endpoints: s.array(s.lazy(() => harnessEndpointSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
