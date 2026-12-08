import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  credentialRotationConfigSchema,
  type CredentialRotationConfig,
} from "./credential-rotation-config.js";

export type PaymentsManagersConnectorsRotateCredentialsRequest = {
  /** Exactly one member is set. */
  credentialsToRotate: CredentialRotationConfig;
  /**
   * A unique, case-sensitive identifier to ensure that the API request completes no more than one
   * time. If you don't specify this field, a value is randomly generated for you. If this token
   * matches a previous request, the service ignores the request, but doesn't return an error. For
   * more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paymentsManagersConnectorsRotateCredentialsRequestSchema: Schema<PaymentsManagersConnectorsRotateCredentialsRequest> =
  s.object<PaymentsManagersConnectorsRotateCredentialsRequest>(
    {
      credentialsToRotate: credentialRotationConfigSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
