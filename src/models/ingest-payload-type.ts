import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationalAmazonBedrockOperationsApiSchema,
  type ConversationalAmazonBedrockOperationsApi,
} from "./conversational-amazon-bedrock-operations-api.js";
import { memoryJsonDataSchema, type MemoryJsonData } from "./memory-json-data.js";

/** Exactly one member is set. */
export type IngestPayloadType = {
  conversational?: ConversationalAmazonBedrockOperationsApi;
  json?: MemoryJsonData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ingestPayloadTypeSchema: Schema<IngestPayloadType> = s.object<IngestPayloadType>(
  {
    conversational: s.optional(s.lazy(() => conversationalAmazonBedrockOperationsApiSchema)),
    json: s.optional(s.lazy(() => memoryJsonDataSchema)),
  },
  { additionalProperties: s.json() },
);
