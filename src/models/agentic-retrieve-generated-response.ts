import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agenticRetrieveCitationSchema, type AgenticRetrieveCitation } from "./agentic-retrieve-citation.js";

export type AgenticRetrieveGeneratedResponse = {
  /** The generated answer text. */
  answer: string;
  /** Citations mapping spans of the answer to supporting results. */
  citations?: AgenticRetrieveCitation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveGeneratedResponseSchema: Schema<AgenticRetrieveGeneratedResponse> =
  s.object<AgenticRetrieveGeneratedResponse>(
    {
      answer: s.string(),
      citations: s.optional(s.array(s.lazy(() => agenticRetrieveCitationSchema))),
    },
    { additionalProperties: s.json() },
  );
