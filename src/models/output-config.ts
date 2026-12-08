import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputFormatSchema, type OutputFormat } from "./output-format.js";

export type OutputConfig = {
  textFormat?: OutputFormat;
  /**
   * The effort level for the model to use when generating a response. Higher effort levels allow
   * the model to spend more time reasoning before responding. Supported values are low, medium,
   * high, xhigh, and max. When extended thinking is disabled, the effort level is capped at high.
   * Use effort high or below, or enable thinking to use higher effort levels.
   */
  effort?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputConfigSchema: Schema<OutputConfig> = s.object<OutputConfig>(
  {
    textFormat: s.optional(s.lazy(() => outputFormatSchema)),
    effort: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
