import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ratingScaleItemSchema, type RatingScaleItem } from "./rating-scale-item.js";

export type CustomMetricDefinition = {
  /** The name for a custom metric. Names must be unique in your Amazon Web Services region. */
  name: string;
  /**
   * The prompt for a custom metric that instructs the evaluator model how to rate the model or RAG
   * source under evaluation.
   */
  instructions: string;
  /**
   * Defines the rating scale to be used for a custom metric. We recommend that you always define a
   * ratings scale when creating a custom metric. If you don't define a scale, Amazon Bedrock won't
   * be able to visually display the results of the evaluation in the console or calculate average
   * values of numerical scores. For more information on specifying a rating scale, see Specifying
   * an output schema (rating scale).
   */
  ratingScale?: RatingScaleItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customMetricDefinitionSchema: Schema<CustomMetricDefinition> = s.object<CustomMetricDefinition>(
  {
    name: s.string(),
    instructions: s.string(),
    ratingScale: s.optional(s.array(s.lazy(() => ratingScaleItemSchema))),
  },
  { additionalProperties: s.json() },
);
