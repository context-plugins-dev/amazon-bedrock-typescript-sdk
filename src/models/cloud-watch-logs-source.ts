import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudWatchFilterConfigSchema, type CloudWatchFilterConfig } from "./cloud-watch-filter-config.js";

export type CloudWatchLogsSource = {
  /** The list of agent service names to filter traces within the specified log groups. */
  serviceNames: string[];
  /** The list of CloudWatch log group names to read agent traces from. Maximum of 10 log groups. */
  logGroupNames?: string[];
  /**
   * The list of CloudWatch log group name prefixes to read agent traces from. Specify this instead
   * of logGroupNames to match log groups by prefix. Maximum of 5 prefixes. Specify either
   * logGroupNames or logGroupNamePrefixes, not both. One of the two is required.
   */
  logGroupNamePrefixes?: string[];
  filterConfig?: CloudWatchFilterConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogsSourceSchema: Schema<CloudWatchLogsSource> = s.object<CloudWatchLogsSource>(
  {
    serviceNames: s.array(s.string()),
    logGroupNames: s.optional(s.array(s.string())),
    logGroupNamePrefixes: s.optional(s.array(s.string())),
    filterConfig: s.optional(s.lazy(() => cloudWatchFilterConfigSchema)),
  },
  { additionalProperties: s.json() },
);
