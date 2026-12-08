import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PreProcessingParsedResponse = {
  /**
   * The text returned by the parsing of the pre-processing step, explaining the steps that the
   * agent plans to take in orchestration, if the user input is valid.
   */
  rationale?: string;
  /**
   * Whether the user input is valid or not. If false, the agent doesn't proceed to orchestration.
   */
  isValid?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const preProcessingParsedResponseSchema: Schema<PreProcessingParsedResponse> =
  s.object<PreProcessingParsedResponse>(
    {
      rationale: s.optional(s.string()),
      isValid: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
