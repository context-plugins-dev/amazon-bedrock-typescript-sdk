import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockEvaluatorModel = {
  /**
   * The Amazon Resource Name (ARN) of the evaluator model used used in knowledge base evaluation
   * job or in model evaluation job that use a model as judge.
   */
  modelIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockEvaluatorModelSchema: Schema<BedrockEvaluatorModel> = s.object<BedrockEvaluatorModel>(
  {
    modelIdentifier: s.string(),
  },
  { additionalProperties: s.json() },
);
