import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomDocumentIdentifier = {
  /** The identifier of the document to ingest into a custom data source. */
  id: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customDocumentIdentifierSchema: Schema<CustomDocumentIdentifier> =
  s.object<CustomDocumentIdentifier>(
    {
      id: s.string(),
    },
    { additionalProperties: s.json() },
  );
