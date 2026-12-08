import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcConfigurationSummarySchema, type VpcConfigurationSummary } from "./vpc-configuration-summary.js";

export type ListVpcConfigurationsResponse = {
  /** A list of VPC configuration summaries. */
  items: VpcConfigurationSummary[];
  /**
   * A pagination token to retrieve the next page of results, present when the total number of
   * results exceeds the maximum number of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVpcConfigurationsResponseSchema: Schema<ListVpcConfigurationsResponse> =
  s.object<ListVpcConfigurationsResponse>(
    {
      items: s.array(s.lazy(() => vpcConfigurationSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
