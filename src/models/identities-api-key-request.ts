import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IdentitiesApiKeyRequest = {
  /** The identity token of the workload from which you want to retrieve the API key. */
  workloadIdentityToken: string;
  /** The credential provider name for the resource from which you are retrieving the API key. */
  resourceCredentialProviderName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesApiKeyRequestSchema: Schema<IdentitiesApiKeyRequest> =
  s.object<IdentitiesApiKeyRequest>(
    {
      workloadIdentityToken: s.string(),
      resourceCredentialProviderName: s.string(),
    },
    { additionalProperties: s.json() },
  );
