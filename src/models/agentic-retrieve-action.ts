import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveActionDetailsSchema,
  type AgenticRetrieveActionDetails,
} from "./agentic-retrieve-action-details.js";
import {
  agenticRetrieveCodeExecutionDetailsSchema,
  type AgenticRetrieveCodeExecutionDetails,
} from "./agentic-retrieve-code-execution-details.js";
import {
  agenticRetrieveFullDocExpansionDetailsSchema,
  type AgenticRetrieveFullDocExpansionDetails,
} from "./agentic-retrieve-full-doc-expansion-details.js";
import {
  agenticRetrieveMemoryRetrieveDetailsSchema,
  type AgenticRetrieveMemoryRetrieveDetails,
} from "./agentic-retrieve-memory-retrieve-details.js";

export type AgenticRetrieveAction = {
  retrieve?: AgenticRetrieveActionDetails;
  fullDocumentExpansion?: AgenticRetrieveFullDocExpansionDetails;
  memoryRetrieve?: AgenticRetrieveMemoryRetrieveDetails;
  codeExecution?: AgenticRetrieveCodeExecutionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveActionSchema: Schema<AgenticRetrieveAction> = s.object<AgenticRetrieveAction>(
  {
    retrieve: s.optional(s.lazy(() => agenticRetrieveActionDetailsSchema)),
    fullDocumentExpansion: s.optional(s.lazy(() => agenticRetrieveFullDocExpansionDetailsSchema)),
    memoryRetrieve: s.optional(s.lazy(() => agenticRetrieveMemoryRetrieveDetailsSchema)),
    codeExecution: s.optional(s.lazy(() => agenticRetrieveCodeExecutionDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
