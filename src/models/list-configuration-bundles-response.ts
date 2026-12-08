import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationBundleSummarySchema,
  type ConfigurationBundleSummary,
} from "./configuration-bundle-summary.js";

export type ListConfigurationBundlesResponse = {
  /** The list of configuration bundle summaries. */
  bundles: ConfigurationBundleSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfigurationBundlesResponseSchema: Schema<ListConfigurationBundlesResponse> =
  s.object<ListConfigurationBundlesResponse>(
    {
      bundles: s.array(s.lazy(() => configurationBundleSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
