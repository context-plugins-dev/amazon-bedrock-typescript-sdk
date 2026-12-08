import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  outputFormatAmazonBedrockOperationsApiSchema,
  type OutputFormatAmazonBedrockOperationsApi,
} from "./output-format-amazon-bedrock-operations-api.js";
import { userContextSchema, type UserContext } from "./user-context.js";

export type KnowledgebasesDatasourcesDocumentsDocumentIdContentRequest = {
  /**
   * The unique identifier (in UUID format) of an image embedded in the specified document. Set this
   * parameter to the _media_id value in the metadata of the corresponding Retrieve result. If you
   * specify this parameter, the response contains a pre-signed URL for the image instead of the
   * document, and you must omit outputFormat or set it to RAW.
   */
  mediaId?: string;
  /**
   * The output format for the content. You can specify one of the following values: RAW Returns the
   * original document, or the selected image if you specify mediaId. EXTRACTED Returns parsed
   * document text as JSON. If you omit this parameter, the default is RAW. You can't use EXTRACTED
   * with mediaId.
   */
  outputFormat?: OutputFormatAmazonBedrockOperationsApi;
  userContext?: UserContext;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const knowledgebasesDatasourcesDocumentsDocumentIdContentRequestSchema: Schema<KnowledgebasesDatasourcesDocumentsDocumentIdContentRequest> =
  s.object<KnowledgebasesDatasourcesDocumentsDocumentIdContentRequest>(
    {
      mediaId: s.optional(s.string()),
      outputFormat: s.optional(s.lazy(() => outputFormatAmazonBedrockOperationsApiSchema)),
      userContext: s.optional(s.lazy(() => userContextSchema)),
    },
    { additionalProperties: s.json() },
  );
