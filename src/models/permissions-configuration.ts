import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PermissionsConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the IAM role that AgentCore assumes to manage the capacity
   * provider, including launching, tagging, and terminating instances and their network interfaces.
   * We recommend scoping this role to the minimum permissions that your workloads require.
   */
  capacityProviderOperatorRoleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const permissionsConfigurationSchema: Schema<PermissionsConfiguration> =
  s.object<PermissionsConfiguration>(
    {
      capacityProviderOperatorRoleArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
