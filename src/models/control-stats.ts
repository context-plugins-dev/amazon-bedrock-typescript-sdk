import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ControlStats = {
  /** The name of the control variant. */
  variantName: string;
  /** The number of sessions evaluated for the control variant. */
  sampleSize: number;
  /** The mean evaluation score for the control variant. */
  mean: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const controlStatsSchema: Schema<ControlStats> = s.object<ControlStats>(
  {
    variantName: s.string(),
    sampleSize: s.int(),
    mean: s.float64(),
  },
  { additionalProperties: s.json() },
);
