import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailImageCoverageSchema, type GuardrailImageCoverage } from "./guardrail-image-coverage.js";
import {
  guardrailTextCharactersCoverageSchema,
  type GuardrailTextCharactersCoverage,
} from "./guardrail-text-characters-coverage.js";

export type GuardrailCoverage = {
  textCharacters?: GuardrailTextCharactersCoverage;
  images?: GuardrailImageCoverage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailCoverageSchema: Schema<GuardrailCoverage> = s.object<GuardrailCoverage>(
  {
    textCharacters: s.optional(s.lazy(() => guardrailTextCharactersCoverageSchema)),
    images: s.optional(s.lazy(() => guardrailImageCoverageSchema)),
  },
  { additionalProperties: s.json() },
);
