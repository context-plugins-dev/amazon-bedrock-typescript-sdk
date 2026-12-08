import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  storageFlowNodeS3ConfigurationSchema,
  type StorageFlowNodeS3Configuration,
} from "./storage-flow-node-s3-configuration.js";

/** Exactly one member is set. */
export type StorageFlowNodeServiceConfiguration = {
  s3?: StorageFlowNodeS3Configuration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const storageFlowNodeServiceConfigurationSchema: Schema<StorageFlowNodeServiceConfiguration> =
  s.object<StorageFlowNodeServiceConfiguration>(
    {
      s3: s.optional(s.lazy(() => storageFlowNodeS3ConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
