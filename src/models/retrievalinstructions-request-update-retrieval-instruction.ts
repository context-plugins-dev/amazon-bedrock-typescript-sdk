import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retrievalInstructionContentSchema,
  type RetrievalInstructionContent,
} from "./retrieval-instruction-content.js";

export type RetrievalinstructionsRequestUpdateRetrievalInstruction = {
  instruction: RetrievalInstructionContent;
  /**
   * A replacement description; applied together with the content when the review passes. Omit to
   * clear.
   */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalinstructionsRequestUpdateRetrievalInstructionSchema: Schema<RetrievalinstructionsRequestUpdateRetrievalInstruction> =
  s.object<RetrievalinstructionsRequestUpdateRetrievalInstruction>(
    {
      instruction: retrievalInstructionContentSchema,
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
