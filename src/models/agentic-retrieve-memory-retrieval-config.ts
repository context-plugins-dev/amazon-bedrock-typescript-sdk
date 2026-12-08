import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  agenticRetrieveMemoryMetadataFilterSchema,
  type AgenticRetrieveMemoryMetadataFilter,
} from "./agentic-retrieve-memory-metadata-filter.js";

export type AgenticRetrieveMemoryRetrievalConfig = {
  /**
   * The namespace prefix to filter memory records by. The agent retrieves memory records in
   * namespaces that start with the provided prefix. You must specify either namespace or
   * namespacePath.
   */
  namespace?: string;
  /**
   * The parent namespace to use for hierarchical retrievals. The agent retrieves all memory records
   * whose namespace falls under the same parent hierarchy. You must specify either namespace or
   * namespacePath.
   */
  namespacePath?: string;
  /**
   * The extraction strategy ID that restricts retrieval to memory records produced by a single
   * strategy. Omit this parameter to retrieve records from every strategy on the memory resource.
   */
  strategyId?: string;
  /**
   * The metadata filter expressions that restrict retrieval to matching memory records. You can
   * specify a maximum of 5 expressions.
   */
  metadataFilters?: AgenticRetrieveMemoryMetadataFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveMemoryRetrievalConfigSchema: Schema<AgenticRetrieveMemoryRetrievalConfig> =
  s.object<AgenticRetrieveMemoryRetrievalConfig>(
    {
      namespace: s.optional(s.string()),
      namespacePath: s.optional(s.string()),
      strategyId: s.optional(s.string()),
      metadataFilters: s.optional(s.array(s.lazy(() => agenticRetrieveMemoryMetadataFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
