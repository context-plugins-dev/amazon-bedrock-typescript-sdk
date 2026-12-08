import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { documentOutputFormatSchema, type DocumentOutputFormat } from "./document-output-format.js";
import {
  documentStandardExtractionSchema,
  type DocumentStandardExtraction,
} from "./document-standard-extraction.js";
import {
  documentStandardGenerativeFieldSchema,
  type DocumentStandardGenerativeField,
} from "./document-standard-generative-field.js";

export type DocumentStandardOutputConfiguration = {
  extraction?: DocumentStandardExtraction;
  generativeField?: DocumentStandardGenerativeField;
  outputFormat?: DocumentOutputFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentStandardOutputConfigurationSchema: Schema<DocumentStandardOutputConfiguration> =
  s.object<DocumentStandardOutputConfiguration>(
    {
      extraction: s.optional(s.lazy(() => documentStandardExtractionSchema)),
      generativeField: s.optional(s.lazy(() => documentStandardGenerativeFieldSchema)),
      outputFormat: s.optional(s.lazy(() => documentOutputFormatSchema)),
    },
    { additionalProperties: s.json() },
  );
