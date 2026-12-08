import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parsingModalitySchema, type ParsingModality } from "./parsing-modality.js";
import { parsingPromptSchema, type ParsingPrompt } from "./parsing-prompt.js";

export type BedrockFoundationModelConfiguration = {
  /** The ARN of the foundation model to use for parsing. */
  modelArn: string;
  parsingPrompt?: ParsingPrompt;
  /** Specifies whether to enable parsing of multimodal data, including both text and/or images. */
  parsingModality?: ParsingModality;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockFoundationModelConfigurationSchema: Schema<BedrockFoundationModelConfiguration> =
  s.object<BedrockFoundationModelConfiguration>(
    {
      modelArn: s.string(),
      parsingPrompt: s.optional(s.lazy(() => parsingPromptSchema)),
      parsingModality: s.optional(s.lazy(() => parsingModalitySchema)),
    },
    { additionalProperties: s.json() },
  );
