import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";
import { statusSchema, type Status } from "./status.js";

export type AbTestSummary = {
  /** The unique identifier of the A/B test. */
  abTestId: string;
  /** The Amazon Resource Name (ARN) of the A/B test. */
  abTestArn: string;
  /** The name of the A/B test. */
  name: string;
  /** The current status of the A/B test. */
  status: Status;
  /** The execution status of the A/B test. */
  executionStatus: ExecutionStatus;
  /** The description of the A/B test. */
  description?: string;
  /** The Amazon Resource Name (ARN) of the gateway used for traffic splitting. */
  gatewayArn?: string;
  /** The timestamp when the A/B test was created. */
  createdAt: string;
  /** The timestamp when the A/B test was last updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const abTestSummarySchema: Schema<AbTestSummary> = s.object<AbTestSummary>(
  {
    abTestId: s.string(),
    abTestArn: s.string(),
    name: s.string(),
    status: statusSchema,
    executionStatus: executionStatusSchema,
    description: s.optional(s.string()),
    gatewayArn: s.optional(s.string()),
    createdAt: s.string(),
    updatedAt: s.string(),
  },
  { additionalProperties: s.json() },
);
