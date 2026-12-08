import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveCitationReferenceSchema,
  type AgenticRetrieveCitationReference,
} from "./agentic-retrieve-citation-reference.js";

export type AgenticRetrieveCitation = {
  /** Character offset start in the answer text. */
  startIndex: number;
  /** Character offset end (exclusive) in the answer text. */
  endIndex: number;
  /** References to results that support this span. */
  references: AgenticRetrieveCitationReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveCitationSchema: Schema<AgenticRetrieveCitation> =
  s.object<AgenticRetrieveCitation>(
    {
      startIndex: s.int(),
      endIndex: s.int(),
      references: s.array(s.lazy(() => agenticRetrieveCitationReferenceSchema)),
    },
    { additionalProperties: s.json() },
  );
