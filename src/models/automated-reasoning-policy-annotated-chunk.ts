import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automatedReasoningPolicyAnnotatedContentSchema,
  type AutomatedReasoningPolicyAnnotatedContent,
} from "./automated-reasoning-policy-annotated-content.js";

export type AutomatedReasoningPolicyAnnotatedChunk = {
  /** The page number where this chunk begins, if the document is divided into pages. */
  pageNumber?: number;
  /** The lines of text contained within this chunk, each annotated with its line number. */
  content: AutomatedReasoningPolicyAnnotatedContent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automatedReasoningPolicyAnnotatedChunkSchema: Schema<AutomatedReasoningPolicyAnnotatedChunk> =
  s.object<AutomatedReasoningPolicyAnnotatedChunk>(
    {
      pageNumber: s.optional(s.int()),
      content: s.array(s.lazy(() => automatedReasoningPolicyAnnotatedContentSchema)),
    },
    { additionalProperties: s.json() },
  );
