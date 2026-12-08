import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  retrievalFlowNodeServiceConfigurationSchema,
  type RetrievalFlowNodeServiceConfiguration,
} from "./retrieval-flow-node-service-configuration.js";

export type RetrievalFlowNodeConfiguration = {
  /** Exactly one member is set. */
  serviceConfiguration: RetrievalFlowNodeServiceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalFlowNodeConfigurationSchema: Schema<RetrievalFlowNodeConfiguration> =
  s.object<RetrievalFlowNodeConfiguration>(
    {
      serviceConfiguration: retrievalFlowNodeServiceConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
