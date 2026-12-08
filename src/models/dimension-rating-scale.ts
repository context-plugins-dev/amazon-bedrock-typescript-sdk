import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  categoricalScaleDefinitionSchema,
  type CategoricalScaleDefinition,
} from "./categorical-scale-definition.js";
import {
  numericalScaleDefinitionSchema,
  type NumericalScaleDefinition,
} from "./numerical-scale-definition.js";

/** Exactly one member is set. */
export type DimensionRatingScale = {
  /**
   * The numerical rating scale with defined score values and descriptions for quantitative
   * evaluation of the dimension.
   */
  numerical?: NumericalScaleDefinition[];
  /**
   * The categorical rating scale with named categories and definitions for qualitative evaluation
   * of the dimension.
   */
  categorical?: CategoricalScaleDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dimensionRatingScaleSchema: Schema<DimensionRatingScale> = s.object<DimensionRatingScale>(
  {
    numerical: s.optional(s.array(s.lazy(() => numericalScaleDefinitionSchema))),
    categorical: s.optional(s.array(s.lazy(() => categoricalScaleDefinitionSchema))),
  },
  { additionalProperties: s.json() },
);
