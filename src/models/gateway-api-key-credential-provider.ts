import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { credentialLocationSchema, type CredentialLocation } from "./credential-location.js";

export type GatewayApiKeyCredentialProvider = {
  /**
   * The Amazon Resource Name (ARN) of the API key credential provider. This ARN identifies the
   * provider in Amazon Web Services.
   */
  providerArn: string;
  /**
   * The name of the credential parameter for the API key. This parameter name is used when sending
   * the API key to the target endpoint.
   */
  credentialParameterName?: string;
  /**
   * The prefix for the API key credential. This prefix is added to the API key when sending it to
   * the target endpoint.
   */
  credentialPrefix?: string;
  /**
   * The location of the API key credential. This field specifies where in the request the API key
   * should be placed.
   */
  credentialLocation?: CredentialLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gatewayApiKeyCredentialProviderSchema: Schema<GatewayApiKeyCredentialProvider> =
  s.object<GatewayApiKeyCredentialProvider>(
    {
      providerArn: s.string(),
      credentialParameterName: s.optional(s.string()),
      credentialPrefix: s.optional(s.string()),
      credentialLocation: s.optional(s.lazy(() => credentialLocationSchema)),
    },
    { additionalProperties: s.json() },
  );
