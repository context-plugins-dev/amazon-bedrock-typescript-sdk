import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { confidenceIntervalSchema, type ConfidenceInterval } from "./confidence-interval.js";

export type VariantResult = {
  /** The name of the treatment variant. */
  variantName: string;
  /** The number of sessions evaluated for this variant. */
  sampleSize: number;
  /** The mean evaluation score for this variant. */
  mean: number;
  /** The absolute change in mean score compared to the control variant. */
  absoluteChange?: number;
  /** The percentage change in mean score compared to the control variant. */
  percentChange?: number;
  /** The p-value indicating the statistical significance of the observed difference. */
  pValue?: number;
  confidenceInterval?: ConfidenceInterval;
  /** Whether the observed difference is statistically significant. */
  isSignificant: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const variantResultSchema: Schema<VariantResult> = s.object<VariantResult>(
  {
    variantName: s.string(),
    sampleSize: s.int(),
    mean: s.float64(),
    absoluteChange: s.optional(s.float64()),
    percentChange: s.optional(s.float64()),
    pValue: s.optional(s.float64()),
    confidenceInterval: s.optional(s.lazy(() => confidenceIntervalSchema)),
    isSignificant: s.boolean(),
  },
  { additionalProperties: s.json() },
);
