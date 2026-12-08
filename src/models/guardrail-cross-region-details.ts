import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GuardrailCrossRegionDetails = {
  /**
   * The ID of the guardrail profile that your guardrail is using. Profile availability depends on
   * your current Amazon Web Services Region. For more information, see the Amazon Bedrock User
   * Guide.
   */
  guardrailProfileId?: string;
  /**
   * The Amazon Resource Name (ARN) of the guardrail profile that you're using with your guardrail.
   */
  guardrailProfileArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailCrossRegionDetailsSchema: Schema<GuardrailCrossRegionDetails> =
  s.object<GuardrailCrossRegionDetails>(
    {
      guardrailProfileId: s.optional(s.string()),
      guardrailProfileArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
