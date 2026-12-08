import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageSchema, type Language } from "./language.js";

export type VocabularyEntitySummary = {
  entityId?: string;
  description?: string;
  language?: Language;
  /** num of phrases in the entity */
  numOfPhrases?: number;
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vocabularyEntitySummarySchema: Schema<VocabularyEntitySummary> =
  s.object<VocabularyEntitySummary>(
    {
      entityId: s.optional(s.string()),
      description: s.optional(s.string()),
      language: s.optional(s.lazy(() => languageSchema)),
      numOfPhrases: s.optional(s.int()),
      lastModifiedTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
