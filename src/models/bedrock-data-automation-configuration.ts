import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parsingModalitySchema, type ParsingModality } from "./parsing-modality.js";

export type BedrockDataAutomationConfiguration = {
  /** Specifies whether to enable parsing of multimodal data, including both text and/or images. */
  parsingModality?: ParsingModality;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockDataAutomationConfigurationSchema: Schema<BedrockDataAutomationConfiguration> =
  s.object<BedrockDataAutomationConfiguration>(
    {
      parsingModality: s.optional(s.lazy(() => parsingModalitySchema)),
    },
    { additionalProperties: s.json() },
  );
