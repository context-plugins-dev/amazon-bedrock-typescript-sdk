import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultDestinationSchema, type ResultDestination } from "./result-destination.js";

export type BedrockAgentcoreControlCloudWatchOutputConfig = {
  /**
   * The name of the CloudWatch log group where evaluation results will be written. An existing log
   * group is used as-is; otherwise the service creates it, which requires the evaluation execution
   * role to grant logs:CreateLogGroup on the log group. Don't specify this value when
   * resultDestination is SOURCE_LOG_GROUP. The name can't be under the service-reserved
   * /aws/bedrock-agentcore/evaluations/ namespace, apart from this configuration's own
   * service-managed default group.
   */
  logGroupName?: string;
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

export const bedrockAgentcoreControlCloudWatchOutputConfigSchema: Schema<BedrockAgentcoreControlCloudWatchOutputConfig> =
  s.object<BedrockAgentcoreControlCloudWatchOutputConfig>(
    {
      logGroupName: s.optional(s.string()),
      metricsNamespace: s.optional(s.string()),
      resultDestination: s.optional(s.lazy(() => resultDestinationSchema)),
    },
    { additionalProperties: s.json() },
  );
