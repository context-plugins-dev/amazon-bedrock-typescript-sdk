import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  perVariantOnlineEvaluationConfigSchema,
  type PerVariantOnlineEvaluationConfig,
} from "./per-variant-online-evaluation-config.js";

/** Exactly one member is set. */
export type AbTestEvaluationConfig = {
  /**
   * The Amazon Resource Name (ARN) of a single online evaluation configuration to use for both
   * variants.
   */
  onlineEvaluationConfigArn?: string;
  /**
   * Per-variant online evaluation configurations, allowing different evaluation settings for each
   * variant.
   */
  perVariantOnlineEvaluationConfig?: PerVariantOnlineEvaluationConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const abTestEvaluationConfigSchema: Schema<AbTestEvaluationConfig> = s.object<AbTestEvaluationConfig>(
  {
    onlineEvaluationConfigArn: s.optional(s.string()),
    perVariantOnlineEvaluationConfig: s.optional(
      s.array(s.lazy(() => perVariantOnlineEvaluationConfigSchema)),
    ),
  },
  { additionalProperties: s.json() },
);
