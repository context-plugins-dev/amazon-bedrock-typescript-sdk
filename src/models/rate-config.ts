import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { periodSchema, type Period } from "./period.js";

export type RateConfig = {
  /**
   * The rate value for the limit. For request limits, this is the number of requests allowed per
   * period. For token limits, this is the number of tokens allowed per period. For connection
   * limits, this is the number of concurrent connections allowed.
   */
  rate: number;
  /**
   * The time period for the rate limit. Valid values: second—Measures the rate limit over a
   * one-second window. minute—Measures the rate limit over a one-minute window.
   */
  period: Period;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rateConfigSchema: Schema<RateConfig> = s.object<RateConfig>(
  {
    rate: s.float64(),
    period: periodSchema,
  },
  { additionalProperties: s.json() },
);
