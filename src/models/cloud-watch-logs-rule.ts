import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudWatchLogsFilterSchema, type CloudWatchLogsFilter } from "./cloud-watch-logs-filter.js";

export type CloudWatchLogsRule = {
  /** The list of filters to apply when reading agent traces. */
  filters?: CloudWatchLogsFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLogsRuleSchema: Schema<CloudWatchLogsRule> = s.object<CloudWatchLogsRule>(
  {
    filters: s.optional(s.array(s.lazy(() => cloudWatchLogsFilterSchema))),
  },
  { additionalProperties: s.json() },
);
