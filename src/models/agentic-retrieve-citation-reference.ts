import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgenticRetrieveCitationReference = {
  /** Index into the results array on the same event. */
  resultIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveCitationReferenceSchema: Schema<AgenticRetrieveCitationReference> =
  s.object<AgenticRetrieveCitationReference>(
    {
      resultIndex: s.int(),
    },
    { additionalProperties: s.json() },
  );
