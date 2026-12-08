import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  configurationBundleVersionSummarySchema,
  type ConfigurationBundleVersionSummary,
} from "./configuration-bundle-version-summary.js";

export type ListConfigurationBundleVersionsResponse = {
  /** The list of configuration bundle version summaries. */
  versions: ConfigurationBundleVersionSummary[];
  /**
   * If the total number of results is greater than the maxResults value provided in the request,
   * use this token when making another request in the nextToken field to return the next batch of
   * results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfigurationBundleVersionsResponseSchema: Schema<ListConfigurationBundleVersionsResponse> =
  s.object<ListConfigurationBundleVersionsResponse>(
    {
      versions: s.array(s.lazy(() => configurationBundleVersionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
