import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { externalSourceSchema, type ExternalSource } from "./external-source.js";
import {
  externalSourcesGenerationConfigurationSchema,
  type ExternalSourcesGenerationConfiguration,
} from "./external-sources-generation-configuration.js";

export type ExternalSourcesRetrieveAndGenerateConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the foundation model or inference profile used to generate
   * responses.
   */
  modelArn: string;
  /** The document for the external source wrapper object in the retrieveAndGenerate function. */
  sources: ExternalSource[];
  generationConfiguration?: ExternalSourcesGenerationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const externalSourcesRetrieveAndGenerateConfigurationSchema: Schema<ExternalSourcesRetrieveAndGenerateConfiguration> =
  s.object<ExternalSourcesRetrieveAndGenerateConfiguration>(
    {
      modelArn: s.string(),
      sources: s.array(s.lazy(() => externalSourceSchema)),
      generationConfiguration: s.optional(s.lazy(() => externalSourcesGenerationConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
