import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesListPaymentCredentialProvidersRequest = {
  /** Pagination token. */
  nextToken?: string;
  /** Maximum number of results to return. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesListPaymentCredentialProvidersRequestSchema: Schema<IdentitiesListPaymentCredentialProvidersRequest> =
  s.object<IdentitiesListPaymentCredentialProvidersRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
