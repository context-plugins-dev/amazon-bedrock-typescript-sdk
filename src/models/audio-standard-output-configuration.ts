import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioStandardExtractionSchema, type AudioStandardExtraction } from "./audio-standard-extraction.js";
import {
  audioStandardGenerativeFieldSchema,
  type AudioStandardGenerativeField,
} from "./audio-standard-generative-field.js";

export type AudioStandardOutputConfiguration = {
  extraction?: AudioStandardExtraction;
  generativeField?: AudioStandardGenerativeField;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioStandardOutputConfigurationSchema: Schema<AudioStandardOutputConfiguration> =
  s.object<AudioStandardOutputConfiguration>(
    {
      extraction: s.optional(s.lazy(() => audioStandardExtractionSchema)),
      generativeField: s.optional(s.lazy(() => audioStandardGenerativeFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
