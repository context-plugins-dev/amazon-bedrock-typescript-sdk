import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudWatchLogsRuleSchema, type CloudWatchLogsRule } from "./cloud-watch-logs-rule.js";

export type CloudWatchLogsTraceConfig = {
  /** The list of CloudWatch log group ARNs to read agent traces from. */
  logGroupArns: string[];
  /** The list of service names to filter traces within the specified log groups. */
  serviceNames: string[];
  /** The start time of the time range to read traces from. */
  startTime: string;
  /** The end time of the time range to read traces from. */
  endTime: string;
  rule?: CloudWatchLogsRule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogsTraceConfigSchema: Schema<CloudWatchLogsTraceConfig> =
  s.object<CloudWatchLogsTraceConfig>(
    {
      logGroupArns: s.array(s.string()),
      serviceNames: s.array(s.string()),
      startTime: s.string(),
      endTime: s.string(),
      rule: s.optional(s.lazy(() => cloudWatchLogsRuleSchema)),
    },
    { additionalProperties: s.json() },
  );
