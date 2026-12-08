import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customDocumentIdentifierSchema,
  type CustomDocumentIdentifier,
} from "./custom-document-identifier.js";
import { customS3LocationSchema, type CustomS3Location } from "./custom-s3-location.js";
import { inlineContentSchema, type InlineContent } from "./inline-content.js";
import {
  sourceTypeAmazonBedrockDocumentsApiSchema,
  type SourceTypeAmazonBedrockDocumentsApi,
} from "./source-type-amazon-bedrock-documents-api.js";

export type CustomContent = {
  customDocumentIdentifier: CustomDocumentIdentifier;
  /** The source of the data to ingest. */
  sourceType: SourceTypeAmazonBedrockDocumentsApi;
  s3Location?: CustomS3Location;
  inlineContent?: InlineContent;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customContentSchema: Schema<CustomContent> = s.object<CustomContent>(
  {
    customDocumentIdentifier: customDocumentIdentifierSchema,
    sourceType: sourceTypeAmazonBedrockDocumentsApiSchema,
    s3Location: s.optional(s.lazy(() => customS3LocationSchema)),
    inlineContent: s.optional(s.lazy(() => inlineContentSchema)),
  },
  { additionalProperties: s.json() },
);
