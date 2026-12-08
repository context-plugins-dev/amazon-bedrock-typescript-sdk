import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailChecksResultsSchema, type GuardrailChecksResults } from "./guardrail-checks-results.js";
import {
  guardrailChecksUsageResultsSchema,
  type GuardrailChecksUsageResults,
} from "./guardrail-checks-usage-results.js";

export type InvokeGuardrailChecksResponse = {
  results: GuardrailChecksResults;
  usage: GuardrailChecksUsageResults;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeGuardrailChecksResponseSchema: Schema<InvokeGuardrailChecksResponse> =
  s.object<InvokeGuardrailChecksResponse>(
    {
      results: guardrailChecksResultsSchema,
      usage: guardrailChecksUsageResultsSchema,
    },
    { additionalProperties: s.json() },
  );
