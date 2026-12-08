import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customS3LocationSchema, type CustomS3Location } from "./custom-s3-location.js";
import {
  documentAccessControlEntrySchema,
  type DocumentAccessControlEntry,
} from "./document-access-control-entry.js";
import { metadataAttributeSchema, type MetadataAttribute } from "./metadata-attribute.js";
import { typeDocumentMetadataSchema, type TypeDocumentMetadata } from "./type-document-metadata.js";

export type DocumentMetadata = {
  /** The type of the source source from which to add metadata. */
  type: TypeDocumentMetadata;
  /**
   * An array of objects, each of which defines a metadata attribute to associate with the content
   * to ingest. You define the attributes inline.
   */
  inlineAttributes?: MetadataAttribute[];
  s3Location?: CustomS3Location;
  /** Access control list for the document. Used when metadata type is IN_LINE_ATTRIBUTE. */
  accessControlList?: DocumentAccessControlEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentMetadataSchema: Schema<DocumentMetadata> = s.object<DocumentMetadata>(
  {
    type: typeDocumentMetadataSchema,
    inlineAttributes: s.optional(s.array(s.lazy(() => metadataAttributeSchema))),
    s3Location: s.optional(s.lazy(() => customS3LocationSchema)),
    accessControlList: s.optional(s.array(s.lazy(() => documentAccessControlEntrySchema))),
  },
  { additionalProperties: s.json() },
);
