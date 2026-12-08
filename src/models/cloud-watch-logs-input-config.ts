import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudWatchLogsInputConfig = {
  /** The list of CloudWatch log group names to monitor for agent traces. */
  logGroupNames?: string[];
  /**
   * The list of CloudWatch log group name prefixes to monitor for agent traces. Specify this
   * instead of logGroupNames to match log groups by prefix. Specify either logGroupNames or
   * logGroupNamePrefixes, not both. One of the two is required.
   */
  logGroupNamePrefixes?: string[];
  /**
   * The list of service names to filter traces within the specified log groups. Used to identify
   * relevant agent sessions.
   */
  serviceNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogsInputConfigSchema: Schema<CloudWatchLogsInputConfig> =
  s.object<CloudWatchLogsInputConfig>(
    {
      logGroupNames: s.optional(s.array(s.string())),
      logGroupNamePrefixes: s.optional(s.array(s.string())),
      serviceNames: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
