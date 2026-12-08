import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatasetsExamplesUpdateRequest = {
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Examples to update. Each element is a JSON object containing a required exampleId field
   * identifying the existing example, plus the replacement fields. Maximum 1000 examples per call.
   */
  examples: Record<string, unknown>[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetsExamplesUpdateRequestSchema: Schema<DatasetsExamplesUpdateRequest> =
  s.object<DatasetsExamplesUpdateRequest>(
    {
      clientToken: s.optional(s.string()),
      examples: s.array(s.record(s.string(), s.unknown())),
    },
    { additionalProperties: s.json() },
  );
