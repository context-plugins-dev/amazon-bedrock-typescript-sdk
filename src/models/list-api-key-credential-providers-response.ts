import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiKeyCredentialProviderItemSchema,
  type ApiKeyCredentialProviderItem,
} from "./api-key-credential-provider-item.js";

export type ListApiKeyCredentialProvidersResponse = {
  /** The list of API key credential providers. */
  credentialProviders: ApiKeyCredentialProviderItem[];
  /** Pagination token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listApiKeyCredentialProvidersResponseSchema: Schema<ListApiKeyCredentialProvidersResponse> =
  s.object<ListApiKeyCredentialProvidersResponse>(
    {
      credentialProviders: s.array(s.lazy(() => apiKeyCredentialProviderItemSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
