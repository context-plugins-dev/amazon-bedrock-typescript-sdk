import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CapacityProviderConfiguration = {
  /** The Amazon Resource Name (ARN) of the capacity provider to use for the AgentCore Runtime. */
  capacityProviderArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityProviderConfigurationSchema: Schema<CapacityProviderConfiguration> =
  s.object<CapacityProviderConfiguration>(
    {
      capacityProviderArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
