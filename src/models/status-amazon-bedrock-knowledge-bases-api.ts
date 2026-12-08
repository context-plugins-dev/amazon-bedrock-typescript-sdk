import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the knowledge base. The following statuses are possible: CREATING – The knowledge
 * base is being created. ACTIVE – The knowledge base is ready to be queried. DELETING – The
 * knowledge base is being deleted. UPDATING – The knowledge base is being updated. FAILED – The
 * knowledge base API operation failed.
 */
export const StatusAmazonBedrockKnowledgeBasesApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Updating: "UPDATING",
  Failed: "FAILED",
  DeleteUnsuccessful: "DELETE_UNSUCCESSFUL",
  UpdateUnsuccessful: "UPDATE_UNSUCCESSFUL",
} as const;
export type StatusAmazonBedrockKnowledgeBasesApi =
  | (typeof StatusAmazonBedrockKnowledgeBasesApi)[keyof typeof StatusAmazonBedrockKnowledgeBasesApi]
  | (string & {});

export const statusAmazonBedrockKnowledgeBasesApiSchema: EnumSchema<StatusAmazonBedrockKnowledgeBasesApi> =
  s.enumOf<StatusAmazonBedrockKnowledgeBasesApi>(StatusAmazonBedrockKnowledgeBasesApi);
