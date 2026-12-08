import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveGeneratedResponseSchema,
  type AgenticRetrieveGeneratedResponse,
} from "./agentic-retrieve-generated-response.js";
import {
  agenticRetrieveResultItemSchema,
  type AgenticRetrieveResultItem,
} from "./agentic-retrieve-result-item.js";

export type AgenticRetrieveResultEvent = {
  /** The list of retrieved result items. */
  results: AgenticRetrieveResultItem[];
  generatedResponse?: AgenticRetrieveGeneratedResponse;
  /** Opaque continuation token for paginated results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveResultEventSchema: Schema<AgenticRetrieveResultEvent> =
  s.object<AgenticRetrieveResultEvent>(
    {
      results: s.array(s.lazy(() => agenticRetrieveResultItemSchema)),
      generatedResponse: s.optional(s.lazy(() => agenticRetrieveGeneratedResponseSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
