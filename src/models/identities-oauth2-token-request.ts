import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oauth2FlowSchema, type Oauth2Flow } from "./oauth2-flow.js";

export type IdentitiesOauth2TokenRequest = {
  /** The identity token of the workload from which you want to retrieve the OAuth2 token. */
  workloadIdentityToken: string;
  /** The name of the resource's credential provider. */
  resourceCredentialProviderName: string;
  /** The OAuth scopes being requested. */
  scopes: string[];
  /** The type of flow to be performed. */
  oauth2Flow: Oauth2Flow;
  /**
   * Unique identifier for the user's authentication session for retrieving OAuth2 tokens. This ID
   * tracks the authorization flow state across multiple requests and responses during the OAuth2
   * authentication process.
   */
  sessionUri?: string;
  /**
   * The callback URL to redirect to after the OAuth 2.0 token retrieval is complete. This URL must
   * be one of the provided URLs configured for the workload identity.
   */
  resourceOauth2ReturnUrl?: string;
  /**
   * Indicates whether to always initiate a new three-legged OAuth (3LO) flow, regardless of any
   * existing session.
   */
  forceAuthentication?: boolean;
  /**
   * A map of custom parameters to include in the authorization request to the resource credential
   * provider. These parameters are in addition to the standard OAuth 2.0 flow parameters, and will
   * not override them.
   */
  customParameters?: Record<string, string>;
  /**
   * An opaque string that will be sent back to the callback URL provided in
   * resourceOauth2ReturnUrl. This state should be used to protect the callback URL of your
   * application against CSRF attacks by ensuring the response corresponds to the original request.
   */
  customState?: string;
  /**
   * The resources to include in the token request. These are used to specify the target resources
   * for which the OAuth2 token is being requested.
   */
  resources?: string[];
  /**
   * The audiences to include in the token request. These are used to specify the intended
   * recipients of the OAuth2 token.
   */
  audiences?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identitiesOauth2TokenRequestSchema: Schema<IdentitiesOauth2TokenRequest> =
  s.object<IdentitiesOauth2TokenRequest>(
    {
      workloadIdentityToken: s.string(),
      resourceCredentialProviderName: s.string(),
      scopes: s.array(s.string()),
      oauth2Flow: oauth2FlowSchema,
      sessionUri: s.optional(s.string()),
      resourceOauth2ReturnUrl: s.optional(s.string()),
      forceAuthentication: s.optional(s.boolean()),
      customParameters: s.optional(s.record(s.string(), s.string())),
      customState: s.optional(s.string()),
      resources: s.optional(s.array(s.string())),
      audiences: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
