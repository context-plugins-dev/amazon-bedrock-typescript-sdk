import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryGenerationInputSchema, type QueryGenerationInput } from "./query-generation-input.js";
import {
  transformationConfigurationSchema,
  type TransformationConfiguration,
} from "./transformation-configuration.js";

export type GenerateQueryRequest = {
  queryGenerationInput: QueryGenerationInput;
  transformationConfiguration: TransformationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateQueryRequestSchema: Schema<GenerateQueryRequest> = s.object<GenerateQueryRequest>(
  {
    queryGenerationInput: queryGenerationInputSchema,
    transformationConfiguration: transformationConfigurationSchema,
  },
  { additionalProperties: s.json() },
);
