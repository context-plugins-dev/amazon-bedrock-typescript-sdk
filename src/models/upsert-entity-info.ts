import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vocabularyEntityInfoSchema, type VocabularyEntityInfo } from "./vocabulary-entity-info.js";

/** Exactly one member is set. */
export type UpsertEntityInfo = {
  vocabulary?: VocabularyEntityInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const upsertEntityInfoSchema: Schema<UpsertEntityInfo> = s.object<UpsertEntityInfo>(
  {
    vocabulary: s.optional(s.lazy(() => vocabularyEntityInfoSchema)),
  },
  { additionalProperties: s.json() },
);
