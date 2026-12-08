import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusHarnessVersionSummarySchema,
  type StatusHarnessVersionSummary,
} from "./status-harness-version-summary.js";

export type HarnessVersionSummary = {
  /** The ID of the harness. */
  harnessId: string;
  /** The name of the harness. */
  harnessName: string;
  /** The ARN of the harness. */
  arn: string;
  /** The version of the harness that this summary describes. */
  harnessVersion: string;
  /** The status of this harness version. */
  status: StatusHarnessVersionSummary;
  /** The timestamp when this harness version was created. */
  createdAt: Date;
  /** The timestamp when this harness version was last updated. */
  updatedAt: Date;
  /** Reason why the create or update operation for this harness version failed. */
  failureReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessVersionSummarySchema: Schema<HarnessVersionSummary> = s.object<HarnessVersionSummary>(
  {
    harnessId: s.string(),
    harnessName: s.string(),
    arn: s.string(),
    harnessVersion: s.string(),
    status: statusHarnessVersionSummarySchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    failureReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
