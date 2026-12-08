import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudWatchLogsSourceSchema, type CloudWatchLogsSource } from "./cloud-watch-logs-source.js";
import {
  onlineEvaluationConfigSourceSchema,
  type OnlineEvaluationConfigSource,
} from "./online-evaluation-config-source.js";

/** Exactly one member is set. */
export type DataSourceConfig = {
  cloudWatchLogs?: CloudWatchLogsSource;
  onlineEvaluationConfigSource?: OnlineEvaluationConfigSource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSourceConfigSchema: Schema<DataSourceConfig> = s.object<DataSourceConfig>(
  {
    cloudWatchLogs: s.optional(s.lazy(() => cloudWatchLogsSourceSchema)),
    onlineEvaluationConfigSource: s.optional(s.lazy(() => onlineEvaluationConfigSourceSchema)),
  },
  { additionalProperties: s.json() },
);
