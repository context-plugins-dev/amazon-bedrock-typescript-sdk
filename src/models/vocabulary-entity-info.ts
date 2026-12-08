import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageSchema, type Language } from "./language.js";
import { phraseSchema, type Phrase } from "./phrase.js";

export type VocabularyEntityInfo = {
  entityId?: string;
  description?: string;
  language: Language;
  phrases: Phrase[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vocabularyEntityInfoSchema: Schema<VocabularyEntityInfo> = s.object<VocabularyEntityInfo>(
  {
    entityId: s.optional(s.string()),
    description: s.optional(s.string()),
    language: languageSchema,
    phrases: s.array(s.lazy(() => phraseSchema)),
  },
  { additionalProperties: s.json() },
);
