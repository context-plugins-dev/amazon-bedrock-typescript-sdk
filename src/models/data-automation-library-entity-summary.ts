import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vocabularyEntitySummarySchema, type VocabularyEntitySummary } from "./vocabulary-entity-summary.js";

/** Exactly one member is set. */
export type DataAutomationLibraryEntitySummary = {
  vocabulary?: VocabularyEntitySummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataAutomationLibraryEntitySummarySchema: Schema<DataAutomationLibraryEntitySummary> =
  s.object<DataAutomationLibraryEntitySummary>(
    {
      vocabulary: s.optional(s.lazy(() => vocabularyEntitySummarySchema)),
    },
    { additionalProperties: s.json() },
  );
