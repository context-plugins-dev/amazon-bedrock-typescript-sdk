import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lastTransitionStatusRetrievalInstructionSummarySchema,
  type LastTransitionStatusRetrievalInstructionSummary,
} from "./last-transition-status-retrieval-instruction-summary.js";
import {
  statusRetrievalInstructionSummarySchema,
  type StatusRetrievalInstructionSummary,
} from "./status-retrieval-instruction-summary.js";

export type RetrievalInstructionSummary = {
  /** The identifier of the retrieval instruction. */
  retrievalInstructionId: string;
  /** The ARN of the retrieval instruction. */
  retrievalInstructionArn: string;
  /** The name of the retrieval instruction. */
  name: string;
  /** Whether the instruction can be used. Only ACTIVE is resolvable at retrieval time. */
  status: StatusRetrievalInstructionSummary;
  /**
   * The outcome or in-progress state of the most recent create or update of the retrieval
   * instruction.
   */
  lastTransitionStatus: LastTransitionStatusRetrievalInstructionSummary;
  /** When you created the retrieval instruction. */
  createdAt: Date;
  /** When the retrieval instruction was last updated. */
  updatedAt: Date;
  /** A description of the retrieval instruction. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retrievalInstructionSummarySchema: Schema<RetrievalInstructionSummary> =
  s.object<RetrievalInstructionSummary>(
    {
      retrievalInstructionId: s.string(),
      retrievalInstructionArn: s.string(),
      name: s.string(),
      status: statusRetrievalInstructionSummarySchema,
      lastTransitionStatus: lastTransitionStatusRetrievalInstructionSummarySchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
