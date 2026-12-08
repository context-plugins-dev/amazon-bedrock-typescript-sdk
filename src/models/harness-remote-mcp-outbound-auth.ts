import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { iamCredentialProviderSchema, type IamCredentialProvider } from "./iam-credential-provider.js";

/** Exactly one member is set. */
export type HarnessRemoteMcpOutboundAuth = {
  awsIam?: IamCredentialProvider;
  /** No authentication. */
  none?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const harnessRemoteMcpOutboundAuthSchema: Schema<HarnessRemoteMcpOutboundAuth> =
  s.object<HarnessRemoteMcpOutboundAuth>(
    {
      awsIam: s.optional(s.lazy(() => iamCredentialProviderSchema)),
      none: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
