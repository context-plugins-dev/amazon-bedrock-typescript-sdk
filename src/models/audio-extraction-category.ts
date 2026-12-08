import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioExtractionCategoryTypeConfigurationSchema,
  type AudioExtractionCategoryTypeConfiguration,
} from "./audio-extraction-category-type-configuration.js";
import { stateSchema, type State } from "./state.js";
import {
  typeAmazonBedrockDataAutomationProjectsApiSchema,
  type TypeAmazonBedrockDataAutomationProjectsApi,
} from "./type-amazon-bedrock-data-automation-projects-api.js";

export type AudioExtractionCategory = {
  state: State;
  types?: TypeAmazonBedrockDataAutomationProjectsApi[];
  typeConfiguration?: AudioExtractionCategoryTypeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioExtractionCategorySchema: Schema<AudioExtractionCategory> =
  s.object<AudioExtractionCategory>(
    {
      state: stateSchema,
      types: s.optional(s.array(s.lazy(() => typeAmazonBedrockDataAutomationProjectsApiSchema))),
      typeConfiguration: s.optional(s.lazy(() => audioExtractionCategoryTypeConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
