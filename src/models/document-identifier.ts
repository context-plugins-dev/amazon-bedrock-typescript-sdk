import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bedrockAgentS3LocationSchema, type BedrockAgentS3Location } from "./bedrock-agent-s3-location.js";
import {
  customDocumentIdentifierSchema,
  type CustomDocumentIdentifier,
} from "./custom-document-identifier.js";
import {
  dataSourceTypeAmazonBedrockDocumentsApiSchema,
  type DataSourceTypeAmazonBedrockDocumentsApi,
} from "./data-source-type-amazon-bedrock-documents-api.js";

export type DocumentIdentifier = {
  /** The type of data source connected to the knowledge base that contains the document. */
  dataSourceType: DataSourceTypeAmazonBedrockDocumentsApi;
  s3?: BedrockAgentS3Location;
  custom?: CustomDocumentIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentIdentifierSchema: Schema<DocumentIdentifier> = s.object<DocumentIdentifier>(
  {
    dataSourceType: dataSourceTypeAmazonBedrockDocumentsApiSchema,
    s3: s.optional(s.lazy(() => bedrockAgentS3LocationSchema)),
    custom: s.optional(s.lazy(() => customDocumentIdentifierSchema)),
  },
  { additionalProperties: s.json() },
);
