import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  documentOutputAdditionalFileFormatSchema,
  type DocumentOutputAdditionalFileFormat,
} from "./document-output-additional-file-format.js";
import {
  documentOutputTextFormatSchema,
  type DocumentOutputTextFormat,
} from "./document-output-text-format.js";

export type DocumentOutputFormat = {
  textFormat: DocumentOutputTextFormat;
  additionalFileFormat: DocumentOutputAdditionalFileFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentOutputFormatSchema: Schema<DocumentOutputFormat> = s.object<DocumentOutputFormat>(
  {
    textFormat: documentOutputTextFormatSchema,
    additionalFileFormat: documentOutputAdditionalFileFormatSchema,
  },
  { additionalProperties: s.json() },
);
