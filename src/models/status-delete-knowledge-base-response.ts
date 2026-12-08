import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the knowledge base and whether it has been successfully deleted. */
export const StatusDeleteKnowledgeBaseResponse = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Updating: "UPDATING",
  Failed: "FAILED",
  DeleteUnsuccessful: "DELETE_UNSUCCESSFUL",
  UpdateUnsuccessful: "UPDATE_UNSUCCESSFUL",
} as const;
export type StatusDeleteKnowledgeBaseResponse =
  | (typeof StatusDeleteKnowledgeBaseResponse)[keyof typeof StatusDeleteKnowledgeBaseResponse]
  | (string & {});

export const statusDeleteKnowledgeBaseResponseSchema: EnumSchema<StatusDeleteKnowledgeBaseResponse> =
  s.enumOf<StatusDeleteKnowledgeBaseResponse>(StatusDeleteKnowledgeBaseResponse);
