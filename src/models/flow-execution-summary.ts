import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockExecutionsApiSchema,
  type StatusAmazonBedrockExecutionsApi,
} from "./status-amazon-bedrock-executions-api.js";

export type FlowExecutionSummary = {
  /** The Amazon Resource Name (ARN) that uniquely identifies the flow execution. */
  executionArn: string;
  /** The unique identifier of the flow alias used for the execution. */
  flowAliasIdentifier: string;
  /** The unique identifier of the flow. */
  flowIdentifier: string;
  /** The version of the flow used for the execution. */
  flowVersion: string;
  /** The current status of the flow execution. Flow executions time out after 24 hours. */
  status: StatusAmazonBedrockExecutionsApi;
  /** The timestamp when the flow execution was created. */
  createdAt: Date;
  /**
   * The timestamp when the flow execution ended. This field is only populated when the execution
   * has completed, failed, timed out, or been aborted.
   */
  endedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowExecutionSummarySchema: Schema<FlowExecutionSummary> = s.object<FlowExecutionSummary>(
  {
    executionArn: s.string(),
    flowAliasIdentifier: s.string(),
    flowIdentifier: s.string(),
    flowVersion: s.string(),
    status: statusAmazonBedrockExecutionsApiSchema,
    createdAt: s.dateTime(),
    endedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
