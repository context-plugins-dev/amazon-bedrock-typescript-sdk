import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailCrossRegionConfig = {
  /**
   * The ID or Amazon Resource Name (ARN) of the guardrail profile that your guardrail is using.
   * Guardrail profile availability depends on your current Amazon Web Services Region. For more
   * information, see the Amazon Bedrock User Guide.
   */
  guardrailProfileIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailCrossRegionConfigSchema: Schema<GuardrailCrossRegionConfig> =
  s.object<GuardrailCrossRegionConfig>(
    {
      guardrailProfileIdentifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
