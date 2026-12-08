import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SamplingConfig = {
  /** The percentage of agent traces to sample for evaluation, ranging from 0.01% to 100%. */
  samplingPercentage: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const samplingConfigSchema: Schema<SamplingConfig> = s.object<SamplingConfig>(
  {
    samplingPercentage: s.float64(),
  },
  { additionalProperties: s.json() },
);
