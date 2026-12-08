import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockMemoryrecordsApiSchema,
  type StatusAmazonBedrockMemoryrecordsApi,
} from "./status-amazon-bedrock-memoryrecords-api.js";

export type MemoryRecordOutput = {
  /** The unique ID associated to the memory record. */
  memoryRecordId: string;
  /** The status of the memory record operation (e.g., SUCCEEDED, FAILED). */
  status: StatusAmazonBedrockMemoryrecordsApi;
  /** The client-provided identifier that was used to track this record operation. */
  requestIdentifier?: string;
  /** The error code returned when the memory record operation fails. */
  errorCode?: number;
  /** A human-readable error message describing why the memory record operation failed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryRecordOutputSchema: Schema<MemoryRecordOutput> = s.object<MemoryRecordOutput>(
  {
    memoryRecordId: s.string(),
    status: statusAmazonBedrockMemoryrecordsApiSchema,
    requestIdentifier: s.optional(s.string()),
    errorCode: s.optional(s.int()),
    errorMessage: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
