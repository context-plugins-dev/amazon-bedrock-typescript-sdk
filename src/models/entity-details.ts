import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vocabularyEntitySchema, type VocabularyEntity } from "./vocabulary-entity.js";

/** Exactly one member is set. */
export type EntityDetails = {
  vocabulary?: VocabularyEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const entityDetailsSchema: Schema<EntityDetails> = s.object<EntityDetails>(
  {
    vocabulary: s.optional(s.lazy(() => vocabularyEntitySchema)),
  },
  { additionalProperties: s.json() },
);
