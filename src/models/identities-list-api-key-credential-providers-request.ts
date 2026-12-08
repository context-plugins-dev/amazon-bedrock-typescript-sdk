import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesListApiKeyCredentialProvidersRequest = {
  /** Pagination token. */
  nextToken?: string;
  /** Maximum number of results to return. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesListApiKeyCredentialProvidersRequestSchema: Schema<IdentitiesListApiKeyCredentialProvidersRequest> =
  s.object<IdentitiesListApiKeyCredentialProvidersRequest>(
    {
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
