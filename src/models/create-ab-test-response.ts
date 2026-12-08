import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  executionStatusVariantGhrmejSchema,
  type ExecutionStatusVariantGhrmej,
} from "./execution-status-variant-ghrmej.js";
import { statusVariantWxsnwbSchema, type StatusVariantWxsnwb } from "./status-variant-wxsnwb.js";

export type CreateAbTestResponse = {
  /** The unique identifier of the created A/B test. */
  abTestId: string;
  /** The Amazon Resource Name (ARN) of the created A/B test. */
  abTestArn: string;
  /** The name of the A/B test. */
  name?: string;
  /** The status of the A/B test. */
  status: StatusVariantWxsnwb;
  /** The execution status indicating whether the A/B test is currently running. */
  executionStatus: ExecutionStatusVariantGhrmej;
  /** The timestamp when the A/B test was created. */
  createdAt: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAbTestResponseSchema: Schema<CreateAbTestResponse> = s.object<CreateAbTestResponse>(
  {
    abTestId: s.string(),
    abTestArn: s.string(),
    name: s.optional(s.string()),
    status: statusVariantWxsnwbSchema,
    executionStatus: executionStatusVariantGhrmejSchema,
    createdAt: s.string(),
  },
  { additionalProperties: s.json() },
);
