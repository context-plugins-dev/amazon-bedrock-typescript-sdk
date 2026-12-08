import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailChecksContentFilterResultEntrySchema,
  type GuardrailChecksContentFilterResultEntry,
} from "./guardrail-checks-content-filter-result-entry.js";

export type GuardrailChecksContentFilterResult = {
  /** The per-category content filter results. */
  results: GuardrailChecksContentFilterResultEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksContentFilterResultSchema: Schema<GuardrailChecksContentFilterResult> =
  s.object<GuardrailChecksContentFilterResult>(
    {
      results: s.array(s.lazy(() => guardrailChecksContentFilterResultEntrySchema)),
    },
    { additionalProperties: s.json() },
  );
