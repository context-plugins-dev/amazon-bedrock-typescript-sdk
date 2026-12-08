import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowExecutionErrorSchema, type FlowExecutionError } from "./flow-execution-error.js";
import {
  statusAmazonBedrockExecutionsApiSchema,
  type StatusAmazonBedrockExecutionsApi,
} from "./status-amazon-bedrock-executions-api.js";

export type GetFlowExecutionResponse = {
  /** The Amazon Resource Name (ARN) that uniquely identifies the flow execution. */
  executionArn: string;
  /** The current status of the flow execution. Flow executions time out after 24 hours. */
  status: StatusAmazonBedrockExecutionsApi;
  /** The timestamp when the flow execution started. */
  startedAt: Date;
  /**
   * The timestamp when the flow execution ended. This field is only populated when the execution
   * has completed, failed, timed out, or been aborted.
   */
  endedAt?: Date;
  /**
   * A list of errors that occurred during the flow execution. Each error includes an error code,
   * message, and the node where the error occurred, if applicable.
   */
  errors?: FlowExecutionError[];
  /** The unique identifier of the flow alias used for the execution. */
  flowAliasIdentifier: string;
  /** The unique identifier of the flow. */
  flowIdentifier: string;
  /** The version of the flow used for the execution. */
  flowVersion: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFlowExecutionResponseSchema: Schema<GetFlowExecutionResponse> =
  s.object<GetFlowExecutionResponse>(
    {
      executionArn: s.string(),
      status: statusAmazonBedrockExecutionsApiSchema,
      startedAt: s.dateTime(),
      endedAt: s.optional(s.dateTime()),
      errors: s.optional(s.array(s.lazy(() => flowExecutionErrorSchema))),
      flowAliasIdentifier: s.string(),
      flowIdentifier: s.string(),
      flowVersion: s.string(),
    },
    { additionalProperties: s.json() },
  );
