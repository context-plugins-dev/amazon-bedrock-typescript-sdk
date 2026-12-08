import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveMemoryMetadataValueSchema,
  type AgenticRetrieveMemoryMetadataValue,
} from "./agentic-retrieve-memory-metadata-value.js";

/** Exactly one member is set. */
export type AgenticRetrieveMemoryMetadataFilterRight = {
  /** Exactly one member is set. */
  metadataValue?: AgenticRetrieveMemoryMetadataValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveMemoryMetadataFilterRightSchema: Schema<AgenticRetrieveMemoryMetadataFilterRight> =
  s.object<AgenticRetrieveMemoryMetadataFilterRight>(
    {
      metadataValue: s.optional(s.lazy(() => agenticRetrieveMemoryMetadataValueSchema)),
    },
    { additionalProperties: s.json() },
  );
