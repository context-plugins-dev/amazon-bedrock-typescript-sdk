import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultDestinationSchema, type ResultDestination } from "./result-destination.js";

export type CloudWatchOutputConfig = {
  /**
   * The name of the CloudWatch log group where evaluation results will be written. This value
   * doesn't apply when resultDestination is SOURCE_LOG_GROUP, because results are written back to
   * the trace source log group. The name can't be under the service-reserved
   * /aws/bedrock-agentcore/evaluations/ namespace, apart from the service-managed default group.
   */
  logGroupName?: string;
  /** The name of the CloudWatch log stream where evaluation results will be written. */
  logStreamName?: string;
  /**
   * The CloudWatch metrics namespace where evaluation result metrics are published. If you omit
   * this value, the service publishes metrics to Bedrock-AgentCore/Evaluations. This value can't
   * begin with AWS/.
   */
  metricsNamespace?: string;
  /**
   * The destination where evaluation results are written. Valid values: DEDICATED_LOG_GROUP
   * (default) – Writes results to a dedicated result log group. SOURCE_LOG_GROUP – Writes results
   * back to the log group that the agent traces were read from. If you use this value, don't
   * specify logGroupName.
   */
  resultDestination?: ResultDestination;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchOutputConfigSchema: Schema<CloudWatchOutputConfig> = s.object<CloudWatchOutputConfig>(
  {
    logGroupName: s.optional(s.string()),
    logStreamName: s.optional(s.string()),
    metricsNamespace: s.optional(s.string()),
    resultDestination: s.optional(s.lazy(() => resultDestinationSchema)),
  },
  { additionalProperties: s.json() },
);
