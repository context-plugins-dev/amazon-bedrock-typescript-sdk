import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationDatasetLocationSchema,
  type EvaluationDatasetLocation,
} from "./evaluation-dataset-location.js";

export type EvaluationDataset = {
  /**
   * Used to specify supported built-in prompt datasets. Valid values are Builtin.Bold,
   * Builtin.BoolQ, Builtin.NaturalQuestions, Builtin.Gigaword, Builtin.RealToxicityPrompts,
   * Builtin.TriviaQA, Builtin.T-Rex, Builtin.WomensEcommerceClothingReviews and Builtin.Wikitext2.
   */
  name: string;
  /** Exactly one member is set. */
  datasetLocation?: EvaluationDatasetLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationDatasetSchema: Schema<EvaluationDataset> = s.object<EvaluationDataset>(
  {
    name: s.string(),
    datasetLocation: s.optional(s.lazy(() => evaluationDatasetLocationSchema)),
  },
  { additionalProperties: s.json() },
);
