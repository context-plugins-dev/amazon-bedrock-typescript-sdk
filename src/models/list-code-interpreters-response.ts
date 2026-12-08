import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeInterpreterSummarySchema, type CodeInterpreterSummary } from "./code-interpreter-summary.js";

export type ListCodeInterpretersResponse = {
  /** The list of code interpreter summaries. */
  codeInterpreterSummaries: CodeInterpreterSummary[];
  /** A token to retrieve the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCodeInterpretersResponseSchema: Schema<ListCodeInterpretersResponse> =
  s.object<ListCodeInterpretersResponse>(
    {
      codeInterpreterSummaries: s.array(s.lazy(() => codeInterpreterSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
