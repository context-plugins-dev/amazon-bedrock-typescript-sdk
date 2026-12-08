import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgenticRetrieveSourceRetriever = {
  /** The unique identifier of the source retriever. */
  identifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveSourceRetrieverSchema: Schema<AgenticRetrieveSourceRetriever> =
  s.object<AgenticRetrieveSourceRetriever>(
    {
      identifier: s.string(),
    },
    { additionalProperties: s.json() },
  );
