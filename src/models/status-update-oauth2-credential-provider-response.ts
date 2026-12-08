import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the updated OAuth2 credential provider. */
export const StatusUpdateOauth2CredentialProviderResponse = {
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  Deleting: "DELETING",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusUpdateOauth2CredentialProviderResponse =
  | (typeof StatusUpdateOauth2CredentialProviderResponse)[keyof typeof StatusUpdateOauth2CredentialProviderResponse]
  | (string & {});

export const statusUpdateOauth2CredentialProviderResponseSchema: EnumSchema<StatusUpdateOauth2CredentialProviderResponse> =
  s.enumOf<StatusUpdateOauth2CredentialProviderResponse>(StatusUpdateOauth2CredentialProviderResponse);
