import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockCapacityProvidersApiSchema,
  type StatusAmazonBedrockCapacityProvidersApi,
} from "./status-amazon-bedrock-capacity-providers-api.js";

export type DeleteCapacityProviderOutput = {
  /** The unique identifier of the deleted capacity provider. */
  capacityProviderId: string;
  /**
   * The current status of the capacity provider. For possible values, see CapacityProviderStatus.
   */
  status: StatusAmazonBedrockCapacityProvidersApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCapacityProviderOutputSchema: Schema<DeleteCapacityProviderOutput> =
  s.object<DeleteCapacityProviderOutput>(
    {
      capacityProviderId: s.string(),
      status: statusAmazonBedrockCapacityProvidersApiSchema,
    },
    { additionalProperties: s.json() },
  );
