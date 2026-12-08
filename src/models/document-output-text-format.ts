import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeDocumentOutputTextFormatSchema,
  type TypeDocumentOutputTextFormat,
} from "./type-document-output-text-format.js";

export type DocumentOutputTextFormat = {
  types?: TypeDocumentOutputTextFormat[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentOutputTextFormatSchema: Schema<DocumentOutputTextFormat> =
  s.object<DocumentOutputTextFormat>(
    {
      types: s.optional(s.array(s.lazy(() => typeDocumentOutputTextFormatSchema))),
    },
    { additionalProperties: s.json() },
  );
