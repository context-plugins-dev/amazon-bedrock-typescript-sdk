import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusHarnessSummarySchema, type StatusHarnessSummary } from "./status-harness-summary.js";

export type HarnessSummary = {
  /** The ID of the harness. */
  harnessId: string;
  /** The name of the harness. */
  harnessName: string;
  /** The ARN of the harness. */
  arn: string;
  /** The current status of the harness. */
  status: StatusHarnessSummary;
  /** The timestamp when the harness was created. */
  createdAt: Date;
  /** The timestamp when the harness was last updated. */
  updatedAt: Date;
  /** The latest version of the harness. */
  harnessVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessSummarySchema: Schema<HarnessSummary> = s.object<HarnessSummary>(
  {
    harnessId: s.string(),
    harnessName: s.string(),
    arn: s.string(),
    status: statusHarnessSummarySchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    harnessVersion: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
