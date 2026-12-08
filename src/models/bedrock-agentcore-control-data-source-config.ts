import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLogsInputConfigSchema,
  type CloudWatchLogsInputConfig,
} from "./cloud-watch-logs-input-config.js";

/** Exactly one member is set. */
export type BedrockAgentcoreControlDataSourceConfig = {
  cloudWatchLogs?: CloudWatchLogsInputConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlDataSourceConfigSchema: Schema<BedrockAgentcoreControlDataSourceConfig> =
  s.object<BedrockAgentcoreControlDataSourceConfig>(
    {
      cloudWatchLogs: s.optional(s.lazy(() => cloudWatchLogsInputConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
