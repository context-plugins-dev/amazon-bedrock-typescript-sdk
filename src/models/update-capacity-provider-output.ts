import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockCapacityProvidersApiSchema,
  type StatusAmazonBedrockCapacityProvidersApi,
} from "./status-amazon-bedrock-capacity-providers-api.js";

export type UpdateCapacityProviderOutput = {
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
  /** The timestamp when the capacity provider was created. */
  createdAt: Date;
  /** The timestamp when the capacity provider was last updated. */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCapacityProviderOutputSchema: Schema<UpdateCapacityProviderOutput> =
  s.object<UpdateCapacityProviderOutput>(
    {
      capacityProviderId: s.string(),
      capacityProviderArn: s.string(),
      name: s.string(),
      status: statusAmazonBedrockCapacityProvidersApiSchema,
      createdAt: s.dateTime(),
      lastUpdatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
