import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  performanceConfigurationSchema,
  type PerformanceConfiguration,
} from "./performance-configuration.js";

export type EvaluationBedrockModel = {
  /** The ARN of the Amazon Bedrock model or inference profile specified. */
  modelIdentifier: string;
  /**
   * Each Amazon Bedrock support different inference parameters that change how the model behaves
   * during inference.
   */
  inferenceParams?: string;
  performanceConfig?: PerformanceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationBedrockModelSchema: Schema<EvaluationBedrockModel> = s.object<EvaluationBedrockModel>(
  {
    modelIdentifier: s.string(),
    inferenceParams: s.optional(s.string()),
    performanceConfig: s.optional(s.lazy(() => performanceConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
