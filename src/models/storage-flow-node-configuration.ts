import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storageFlowNodeServiceConfigurationSchema,
  type StorageFlowNodeServiceConfiguration,
} from "./storage-flow-node-service-configuration.js";

export type StorageFlowNodeConfiguration = {
  /** Exactly one member is set. */
  serviceConfiguration: StorageFlowNodeServiceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageFlowNodeConfigurationSchema: Schema<StorageFlowNodeConfiguration> =
  s.object<StorageFlowNodeConfiguration>(
    {
      serviceConfiguration: storageFlowNodeServiceConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
