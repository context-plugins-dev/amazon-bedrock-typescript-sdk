import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoricalScaleDefinitionSchema,
  type CategoricalScaleDefinition,
} from "./categorical-scale-definition.js";
import { evaluationDimensionSchema, type EvaluationDimension } from "./evaluation-dimension.js";
import {
  numericalScaleDefinitionSchema,
  type NumericalScaleDefinition,
} from "./numerical-scale-definition.js";

/** Exactly one member is set. */
export type RatingScale = {
  /**
   * The numerical rating scale with defined score values and descriptions for quantitative
   * evaluation.
   */
  numerical?: NumericalScaleDefinition[];
  /**
   * The categorical rating scale with named categories and definitions for qualitative evaluation.
   */
  categorical?: CategoricalScaleDefinition[];
  /**
   * A list of dimensions that lets an LLM-as-a-judge evaluator score several dimensions of the same
   * target in a single evaluation. Each dimension has its own instruction and rating scale, and
   * produces its own result.
   */
  multiDimensional?: EvaluationDimension[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ratingScaleSchema: Schema<RatingScale> = s.object<RatingScale>(
  {
    numerical: s.optional(s.array(s.lazy(() => numericalScaleDefinitionSchema))),
    categorical: s.optional(s.array(s.lazy(() => categoricalScaleDefinitionSchema))),
    multiDimensional: s.optional(s.array(s.lazy(() => evaluationDimensionSchema))),
  },
  { additionalProperties: s.json() },
);
