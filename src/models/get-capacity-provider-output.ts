import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigurationSchema, type ComputeConfiguration } from "./compute-configuration.js";
import {
  permissionsConfigurationSchema,
  type PermissionsConfiguration,
} from "./permissions-configuration.js";
import {
  statusAmazonBedrockCapacityProvidersApiSchema,
  type StatusAmazonBedrockCapacityProvidersApi,
} from "./status-amazon-bedrock-capacity-providers-api.js";
import { statusCodeSchema, type StatusCode } from "./status-code.js";

export type GetCapacityProviderOutput = {
  /** The unique identifier of the capacity provider. */
  capacityProviderId: string;
  /** The Amazon Resource Name (ARN) of the capacity provider. */
  capacityProviderArn: string;
  /** The name of the capacity provider. */
  name: string;
  /**
   * The current status of the capacity provider. For possible values, see CapacityProviderStatus.
   */
  status: StatusAmazonBedrockCapacityProvidersApi;
  /** The description of the capacity provider, if one was provided. */
  description?: string;
  /**
   * A reason code for a capacity provider that is not in the READY state. Use this code for
   * programmatic error handling.
   */
  statusCode?: StatusCode;
  /**
   * A human-readable message that describes why the capacity provider is not in the READY state.
   * Because these messages can change, use statusCode for programmatic error handling.
   */
  statusReason?: string;
  permissionsConfiguration: PermissionsConfiguration;
  /** Exactly one member is set. */
  computeConfiguration: ComputeConfiguration;
  /** The timestamp when the capacity provider was created. */
  createdAt: Date;
  /** The timestamp when the capacity provider was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityProviderOutputSchema: Schema<GetCapacityProviderOutput> =
  s.object<GetCapacityProviderOutput>(
    {
      capacityProviderId: s.string(),
      capacityProviderArn: s.string(),
      name: s.string(),
      status: statusAmazonBedrockCapacityProvidersApiSchema,
      description: s.optional(s.string()),
      statusCode: s.optional(s.lazy(() => statusCodeSchema)),
      statusReason: s.optional(s.string()),
      permissionsConfiguration: permissionsConfigurationSchema,
      computeConfiguration: computeConfigurationSchema,
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
