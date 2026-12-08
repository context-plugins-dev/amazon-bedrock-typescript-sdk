import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the knowledge base. */
export const StatusKnowledgeBaseSummary = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Deleting: "DELETING",
  Updating: "UPDATING",
  Failed: "FAILED",
  DeleteUnsuccessful: "DELETE_UNSUCCESSFUL",
  UpdateUnsuccessful: "UPDATE_UNSUCCESSFUL",
} as const;
export type StatusKnowledgeBaseSummary =
  | (typeof StatusKnowledgeBaseSummary)[keyof typeof StatusKnowledgeBaseSummary]
  | (string & {});

export const statusKnowledgeBaseSummarySchema: EnumSchema<StatusKnowledgeBaseSummary> =
  s.enumOf<StatusKnowledgeBaseSummary>(StatusKnowledgeBaseSummary);
