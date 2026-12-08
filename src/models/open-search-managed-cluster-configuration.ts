import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  openSearchManagedClusterFieldMappingSchema,
  type OpenSearchManagedClusterFieldMapping,
} from "./open-search-managed-cluster-field-mapping.js";

export type OpenSearchManagedClusterConfiguration = {
  /** The endpoint URL the OpenSearch domain. */
  domainEndpoint: string;
  /** The Amazon Resource Name (ARN) of the OpenSearch domain. */
  domainArn: string;
  /** The name of the vector store. */
  vectorIndexName: string;
  fieldMapping: OpenSearchManagedClusterFieldMapping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openSearchManagedClusterConfigurationSchema: Schema<OpenSearchManagedClusterConfiguration> =
  s.object<OpenSearchManagedClusterConfiguration>(
    {
      domainEndpoint: s.string(),
      domainArn: s.string(),
      vectorIndexName: s.string(),
      fieldMapping: openSearchManagedClusterFieldMappingSchema,
    },
    { additionalProperties: s.json() },
  );
