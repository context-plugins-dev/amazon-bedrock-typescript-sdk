import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  oauth2CredentialProviderItemSchema,
  type Oauth2CredentialProviderItem,
} from "./oauth2-credential-provider-item.js";

export type ListOauth2CredentialProvidersResponse = {
  /** The list of OAuth2 credential providers. */
  credentialProviders: Oauth2CredentialProviderItem[];
  /** Pagination token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOauth2CredentialProvidersResponseSchema: Schema<ListOauth2CredentialProvidersResponse> =
  s.object<ListOauth2CredentialProvidersResponse>(
    {
      credentialProviders: s.array(s.lazy(() => oauth2CredentialProviderItemSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
