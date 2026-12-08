import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";
import { statusVariantWxsnwbSchema, type StatusVariantWxsnwb } from "./status-variant-wxsnwb.js";

export type UpdateAbTestResponse = {
  /** The unique identifier of the updated A/B test. */
  abTestId: string;
  /** The Amazon Resource Name (ARN) of the updated A/B test. */
  abTestArn: string;
  /** The status of the A/B test. */
  status: StatusVariantWxsnwb;
  /** The execution status of the A/B test. */
  executionStatus: ExecutionStatus;
  /** The timestamp when the A/B test was updated. */
  updatedAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAbTestResponseSchema: Schema<UpdateAbTestResponse> = s.object<UpdateAbTestResponse>(
  {
    abTestId: s.string(),
    abTestArn: s.string(),
    status: statusVariantWxsnwbSchema,
    executionStatus: executionStatusSchema,
    updatedAt: s.string(),
  },
  { additionalProperties: s.json() },
);
