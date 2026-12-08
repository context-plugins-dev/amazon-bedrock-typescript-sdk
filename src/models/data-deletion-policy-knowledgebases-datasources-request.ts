import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The data deletion policy for the data source. You can set the data deletion policy to: DELETE:
 * Deletes all data from your data source that’s converted into vector embeddings upon deletion of a
 * knowledge base or data source resource. Note that the vector store itself is not deleted, only
 * the data. This flag is ignored if an Amazon Web Services account is deleted. RETAIN: Retains all
 * data from your data source that’s converted into vector embeddings upon deletion of a knowledge
 * base or data source resource. Note that the vector store itself is not deleted if you delete a
 * knowledge base or data s
 */
export const DataDeletionPolicyKnowledgebasesDatasourcesRequest = {
  Retain: "RETAIN",
  Delete: "DELETE",
} as const;
export type DataDeletionPolicyKnowledgebasesDatasourcesRequest =
  | (typeof DataDeletionPolicyKnowledgebasesDatasourcesRequest)[keyof typeof DataDeletionPolicyKnowledgebasesDatasourcesRequest]
  | (string & {});

export const dataDeletionPolicyKnowledgebasesDatasourcesRequestSchema: EnumSchema<DataDeletionPolicyKnowledgebasesDatasourcesRequest> =
  s.enumOf<DataDeletionPolicyKnowledgebasesDatasourcesRequest>(
    DataDeletionPolicyKnowledgebasesDatasourcesRequest,
  );
