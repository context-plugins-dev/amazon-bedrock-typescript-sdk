import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retrievalInstructionSummarySchema,
  type RetrievalInstructionSummary,
} from "./retrieval-instruction-summary.js";

export type ListRetrievalInstructionsResponse = {
  /** The retrieval instruction summaries in this page. */
  retrievalInstructionSummaries: RetrievalInstructionSummary[];
  /**
   * The pagination token to pass to the next ListRetrievalInstructions call, absent on the last
   * page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRetrievalInstructionsResponseSchema: Schema<ListRetrievalInstructionsResponse> =
  s.object<ListRetrievalInstructionsResponse>(
    {
      retrievalInstructionSummaries: s.array(s.lazy(() => retrievalInstructionSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
