import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lastTransitionStatusUpdateRetrievalInstructionResponseSchema,
  type LastTransitionStatusUpdateRetrievalInstructionResponse,
} from "./last-transition-status-update-retrieval-instruction-response.js";
import {
  statusUpdateRetrievalInstructionResponseSchema,
  type StatusUpdateRetrievalInstructionResponse,
} from "./status-update-retrieval-instruction-response.js";

export type UpdateRetrievalInstructionResponse = {
  /** The identifier of the retrieval instruction. */
  retrievalInstructionId: string;
  /** The ARN of the retrieval instruction. */
  retrievalInstructionArn: string;
  /** The name of the retrieval instruction. */
  name: string;
  /**
   * Whether the instruction can be used. An update never lowers status. Unchanged from the previous
   * value on this response.
   */
  status: StatusUpdateRetrievalInstructionResponse;
  /**
   * Always UPDATING on this response. Poll GetRetrievalInstruction until this member is neither
   * CREATING nor UPDATING, then read the outcome from it.
   */
  lastTransitionStatus: LastTransitionStatusUpdateRetrievalInstructionResponse;
  /** When you created the retrieval instruction. */
  createdAt: Date;
  /** When the retrieval instruction was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRetrievalInstructionResponseSchema: Schema<UpdateRetrievalInstructionResponse> =
  s.object<UpdateRetrievalInstructionResponse>(
    {
      retrievalInstructionId: s.string(),
      retrievalInstructionArn: s.string(),
      name: s.string(),
      status: statusUpdateRetrievalInstructionResponseSchema,
      lastTransitionStatus: lastTransitionStatusUpdateRetrievalInstructionResponseSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
