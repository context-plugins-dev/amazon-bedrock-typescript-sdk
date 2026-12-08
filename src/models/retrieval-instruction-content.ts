import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalInstructionContent = {
  /** How to interpret and decompose the question, and what to prioritise when searching. */
  retrievalGuidance?: string;
  /** Who the assistant is: identity, tone and language. */
  persona?: string;
  /** How the answer is structured, including how sources are cited. */
  answerFormat?: string;
  /**
   * Whether and how to answer: how strongly an answer must be supported, and what to do with
   * questions outside scope.
   */
  answerPolicy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalInstructionContentSchema: Schema<RetrievalInstructionContent> =
  s.object<RetrievalInstructionContent>(
    {
      retrievalGuidance: s.optional(s.string()),
      persona: s.optional(s.string()),
      answerFormat: s.optional(s.string()),
      answerPolicy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
