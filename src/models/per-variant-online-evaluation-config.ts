import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PerVariantOnlineEvaluationConfig = {
  /** The name of the variant this evaluation configuration applies to. */
  name: string;
  /** The Amazon Resource Name (ARN) of the online evaluation configuration for this variant. */
  onlineEvaluationConfigArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const perVariantOnlineEvaluationConfigSchema: Schema<PerVariantOnlineEvaluationConfig> =
  s.object<PerVariantOnlineEvaluationConfig>(
    {
      name: s.string(),
      onlineEvaluationConfigArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
