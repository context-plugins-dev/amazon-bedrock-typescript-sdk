import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IamCredentialProvider = {
  /**
   * The name of the Amazon Web Services service used for SigV4 signing. This value identifies the
   * service to authenticate with when sending requests to the target endpoint.
   */
  service: string;
  /**
   * The Amazon Web Services Region used for SigV4 signing. If not specified, defaults to the Region
   * of the resource that makes the request.
   */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const iamCredentialProviderSchema: Schema<IamCredentialProvider> = s.object<IamCredentialProvider>(
  {
    service: s.string(),
    region: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
