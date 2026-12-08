import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BedrockAgentcoreControlIamCredentialProvider = {
  /**
   * The target Amazon Web Services service name used for SigV4 signing. This value identifies the
   * service that the gateway authenticates with when making requests to the target endpoint.
   */
  service: string;
  /**
   * The Amazon Web Services Region used for SigV4 signing. If not specified, defaults to the
   * gateway's Region.
   */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bedrockAgentcoreControlIamCredentialProviderSchema: Schema<BedrockAgentcoreControlIamCredentialProvider> =
  s.object<BedrockAgentcoreControlIamCredentialProvider>(
    {
      service: s.string(),
      region: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
