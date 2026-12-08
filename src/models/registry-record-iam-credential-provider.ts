import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegistryRecordIamCredentialProvider = {
  /** The Amazon Resource Name (ARN) of the IAM role to assume for SigV4 signing. */
  roleArn?: string;
  /** The SigV4 signing service name (for example, execute-api or bedrock-agentcore). */
  service?: string;
  /**
   * The Amazon Web Services region for SigV4 signing (for example, us-west-2). If not specified,
   * the region is extracted from the MCP server URL hostname, with fallback to the service's own
   * region.
   */
  region?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registryRecordIamCredentialProviderSchema: Schema<RegistryRecordIamCredentialProvider> =
  s.object<RegistryRecordIamCredentialProvider>(
    {
      roleArn: s.optional(s.string()),
      service: s.optional(s.string()),
      region: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
