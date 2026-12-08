import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusFailedSchema, type StatusFailed } from "./status-failed.js";

export type FlowVersionSummary = {
  /** The unique identifier of the flow. */
  id: string;
  /** The Amazon Resource Name (ARN) of the flow that the version belongs to. */
  arn: string;
  /** The status of the flow. */
  status: StatusFailed;
  /** The time at the version was created. */
  createdAt: Date;
  /** The version of the flow. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flowVersionSummarySchema: Schema<FlowVersionSummary> = s.object<FlowVersionSummary>(
  {
    id: s.string(),
    arn: s.string(),
    status: statusFailedSchema,
    createdAt: s.dateTime(),
    version: s.string(),
  },
  { additionalProperties: s.json() },
);
