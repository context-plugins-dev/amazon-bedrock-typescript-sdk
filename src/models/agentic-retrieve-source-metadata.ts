import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retrievalTypeSchema, type RetrievalType } from "./retrieval-type.js";

export type AgenticRetrieveSourceMetadata = {
  /** The identifier of the retrieval source. */
  identifier?: string;
  /** The type of retrieval source. */
  retrievalType?: RetrievalType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveSourceMetadataSchema: Schema<AgenticRetrieveSourceMetadata> =
  s.object<AgenticRetrieveSourceMetadata>(
    {
      identifier: s.optional(s.string()),
      retrievalType: s.optional(s.lazy(() => retrievalTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
