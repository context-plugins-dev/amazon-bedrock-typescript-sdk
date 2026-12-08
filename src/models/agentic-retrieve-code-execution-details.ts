import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveCodeExecutionDocumentSchema,
  type AgenticRetrieveCodeExecutionDocument,
} from "./agentic-retrieve-code-execution-document.js";

export type AgenticRetrieveCodeExecutionDetails = {
  /** The documents that the code reads. This field is present when the code reads documents. */
  documents?: AgenticRetrieveCodeExecutionDocument[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveCodeExecutionDetailsSchema: Schema<AgenticRetrieveCodeExecutionDetails> =
  s.object<AgenticRetrieveCodeExecutionDetails>(
    {
      documents: s.optional(s.array(s.lazy(() => agenticRetrieveCodeExecutionDocumentSchema))),
    },
    { additionalProperties: s.json() },
  );
