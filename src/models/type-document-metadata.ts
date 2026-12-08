import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the source source from which to add metadata. */
export const TypeDocumentMetadata = {
  InLineAttribute: "IN_LINE_ATTRIBUTE",
  S3Location: "S3_LOCATION",
} as const;
export type TypeDocumentMetadata =
  | (typeof TypeDocumentMetadata)[keyof typeof TypeDocumentMetadata]
  | (string & {});

export const typeDocumentMetadataSchema: EnumSchema<TypeDocumentMetadata> =
  s.enumOf<TypeDocumentMetadata>(TypeDocumentMetadata);
