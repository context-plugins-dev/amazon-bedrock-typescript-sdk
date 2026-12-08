import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchEvaluationTraceConfigSchema,
  type BatchEvaluationTraceConfig,
} from "./batch-evaluation-trace-config.js";
import {
  cloudWatchLogsTraceConfigSchema,
  type CloudWatchLogsTraceConfig,
} from "./cloud-watch-logs-trace-config.js";
import {
  onlineEvaluationTraceConfigSchema,
  type OnlineEvaluationTraceConfig,
} from "./online-evaluation-trace-config.js";

/** Exactly one member is set. */
export type AgentTracesConfig = {
  /** Agent traces provided as inline session spans in OpenTelemetry format. */
  sessionSpans?: Record<string, unknown>[];
  cloudwatchLogs?: CloudWatchLogsTraceConfig;
  batchEvaluation?: BatchEvaluationTraceConfig;
  onlineEvaluation?: OnlineEvaluationTraceConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentTracesConfigSchema: Schema<AgentTracesConfig> = s.object<AgentTracesConfig>(
  {
    sessionSpans: s.optional(s.array(s.record(s.string(), s.unknown()))),
    cloudwatchLogs: s.optional(s.lazy(() => cloudWatchLogsTraceConfigSchema)),
    batchEvaluation: s.optional(s.lazy(() => batchEvaluationTraceConfigSchema)),
    onlineEvaluation: s.optional(s.lazy(() => onlineEvaluationTraceConfigSchema)),
  },
  { additionalProperties: s.json() },
);
