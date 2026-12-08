import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageStandardExtractionSchema, type ImageStandardExtraction } from "./image-standard-extraction.js";
import {
  imageStandardGenerativeFieldSchema,
  type ImageStandardGenerativeField,
} from "./image-standard-generative-field.js";

export type ImageStandardOutputConfiguration = {
  extraction?: ImageStandardExtraction;
  generativeField?: ImageStandardGenerativeField;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageStandardOutputConfigurationSchema: Schema<ImageStandardOutputConfiguration> =
  s.object<ImageStandardOutputConfiguration>(
    {
      extraction: s.optional(s.lazy(() => imageStandardExtractionSchema)),
      generativeField: s.optional(s.lazy(() => imageStandardGenerativeFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
