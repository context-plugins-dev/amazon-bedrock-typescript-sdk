import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetrievalinstructionsVersionsRequest = {
  /** A description of this version. Independent of the retrieval instruction's own description. */
  description?: string;
  /**
   * A caller-supplied token that makes a retried call return the version created by the first call
   * rather than a second version. The window is 8 hours.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalinstructionsVersionsRequestSchema: Schema<RetrievalinstructionsVersionsRequest> =
  s.object<RetrievalinstructionsVersionsRequest>(
    {
      description: s.optional(s.string()),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
