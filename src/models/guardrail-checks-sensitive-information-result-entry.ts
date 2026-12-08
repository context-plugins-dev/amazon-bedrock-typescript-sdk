import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeGuardrailChecksSensitiveInformationResultEntrySchema,
  type TypeGuardrailChecksSensitiveInformationResultEntry,
} from "./type-guardrail-checks-sensitive-information-result-entry.js";

export type GuardrailChecksSensitiveInformationResultEntry = {
  /** The PII entity type that was detected. */
  type: TypeGuardrailChecksSensitiveInformationResultEntry;
  /**
   * The confidence score for the detection, ranging from 0.0 to 1.0. Higher values indicate greater
   * confidence.
   */
  confidenceScore: number;
  /** The start character offset of the detected entity within the content block. */
  beginOffset: number;
  /** The end character offset of the detected entity within the content block. */
  endOffset: number;
  /**
   * The zero-based index of the message in the input messages array where the entity was detected.
   */
  messageIndex: number;
  /** The zero-based index of the content block within the message where the entity was detected. */
  contentIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksSensitiveInformationResultEntrySchema: Schema<GuardrailChecksSensitiveInformationResultEntry> =
  s.object<GuardrailChecksSensitiveInformationResultEntry>(
    {
      type: typeGuardrailChecksSensitiveInformationResultEntrySchema,
      confidenceScore: s.float64(),
      beginOffset: s.int(),
      endOffset: s.int(),
      messageIndex: s.int(),
      contentIndex: s.int(),
    },
    { additionalProperties: s.json() },
  );
