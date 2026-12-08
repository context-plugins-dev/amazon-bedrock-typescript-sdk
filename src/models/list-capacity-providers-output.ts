import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityProviderSummarySchema, type CapacityProviderSummary } from "./capacity-provider-summary.js";

export type ListCapacityProvidersOutput = {
  /** The list of capacity provider summaries. */
  capacityProviders: CapacityProviderSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCapacityProvidersOutputSchema: Schema<ListCapacityProvidersOutput> =
  s.object<ListCapacityProvidersOutput>(
    {
      capacityProviders: s.array(s.lazy(() => capacityProviderSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
