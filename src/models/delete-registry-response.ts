import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAmazonBedrockRegistriesApiSchema,
  type StatusAmazonBedrockRegistriesApi,
} from "./status-amazon-bedrock-registries-api.js";

export type DeleteRegistryResponse = {
  /**
   * The current status of the registry, set to DELETING when deletion is initiated. For a list of
   * all possible registry statuses, see the RegistryStatus data type.
   */
  status: StatusAmazonBedrockRegistriesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRegistryResponseSchema: Schema<DeleteRegistryResponse> = s.object<DeleteRegistryResponse>(
  {
    status: statusAmazonBedrockRegistriesApiSchema,
  },
  { additionalProperties: s.json() },
);
