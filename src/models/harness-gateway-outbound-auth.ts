import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { oAuthCredentialProviderSchema, type OAuthCredentialProvider } from "./oauth-credential-provider.js";

/** Exactly one member is set. */
export type HarnessGatewayOutboundAuth = {
  /** SigV4-sign requests using the agent's execution role. */
  awsIam?: string;
  /** No authentication. */
  none?: string;
  oauth?: OAuthCredentialProvider;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessGatewayOutboundAuthSchema: Schema<HarnessGatewayOutboundAuth> =
  s.object<HarnessGatewayOutboundAuth>(
    {
      awsIam: s.optional(s.string()),
      none: s.optional(s.string()),
      oauth: s.optional(s.lazy(() => oAuthCredentialProviderSchema)),
    },
    { additionalProperties: s.json() },
  );
