import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailSummarySchema, type GuardrailSummary } from "./guardrail-summary.js";

export type ListGuardrailsResponse = {
  /** A list of objects, each of which contains details about a guardrail. */
  guardrails: GuardrailSummary[];
  /**
   * If there are more results than were returned in the response, the response returns a nextToken
   * that you can send in another ListGuardrails request to see the next batch of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGuardrailsResponseSchema: Schema<ListGuardrailsResponse> = s.object<ListGuardrailsResponse>(
  {
    guardrails: s.array(s.lazy(() => guardrailSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
