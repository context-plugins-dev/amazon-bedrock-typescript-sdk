import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the instruction can be used. Only ACTIVE is resolvable at retrieval time. */
export const StatusRetrievalInstructionSummary = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusRetrievalInstructionSummary =
  | (typeof StatusRetrievalInstructionSummary)[keyof typeof StatusRetrievalInstructionSummary]
  | (string & {});

export const statusRetrievalInstructionSummarySchema: EnumSchema<StatusRetrievalInstructionSummary> =
  s.enumOf<StatusRetrievalInstructionSummary>(StatusRetrievalInstructionSummary);
