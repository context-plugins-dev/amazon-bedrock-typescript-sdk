import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bedrockAgentByteContentDocSchema,
  type BedrockAgentByteContentDoc,
} from "./bedrock-agent-byte-content-doc.js";
import { textContentDocSchema, type TextContentDoc } from "./text-content-doc.js";
import {
  typeAmazonBedrockDocumentsApiSchema,
  type TypeAmazonBedrockDocumentsApi,
} from "./type-amazon-bedrock-documents-api.js";

export type InlineContent = {
  /** The type of inline content to define. */
  type: TypeAmazonBedrockDocumentsApi;
  byteContent?: BedrockAgentByteContentDoc;
  textContent?: TextContentDoc;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inlineContentSchema: Schema<InlineContent> = s.object<InlineContent>(
  {
    type: typeAmazonBedrockDocumentsApiSchema,
    byteContent: s.optional(s.lazy(() => bedrockAgentByteContentDocSchema)),
    textContent: s.optional(s.lazy(() => textContentDocSchema)),
  },
  { additionalProperties: s.json() },
);
