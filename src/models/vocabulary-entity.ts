import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languageSchema, type Language } from "./language.js";
import { phraseSchema, type Phrase } from "./phrase.js";

export type VocabularyEntity = {
  entityId?: string;
  description?: string;
  language?: Language;
  phrases?: Phrase[];
  lastModifiedTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vocabularyEntitySchema: Schema<VocabularyEntity> = s.object<VocabularyEntity>(
  {
    entityId: s.optional(s.string()),
    description: s.optional(s.string()),
    language: s.optional(s.lazy(() => languageSchema)),
    phrases: s.optional(s.array(s.lazy(() => phraseSchema))),
    lastModifiedTime: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
