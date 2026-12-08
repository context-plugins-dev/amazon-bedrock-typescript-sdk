import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lastTransitionStatusSchema, type LastTransitionStatus } from "./last-transition-status.js";
import {
  statusAmazonBedrockRetrievalinstructionsApiSchema,
  type StatusAmazonBedrockRetrievalinstructionsApi,
} from "./status-amazon-bedrock-retrievalinstructions-api.js";

export type CreateRetrievalInstructionResponse = {
  /** The identifier of the newly created retrieval instruction. */
  retrievalInstructionId: string;
  /** The ARN of the newly created retrieval instruction. */
  retrievalInstructionArn: string;
  /** The name of the retrieval instruction. */
  name: string;
  /**
   * Always INACTIVE on this response. The content review has not run when this call returns, so the
   * resource is not yet usable.
   */
  status: StatusAmazonBedrockRetrievalinstructionsApi;
  /**
   * Always CREATING on this response. Poll GetRetrievalInstruction until this member is neither
   * CREATING nor UPDATING, then read the outcome from it.
   */
  lastTransitionStatus: LastTransitionStatus;
  /** When you created the retrieval instruction. */
  createdAt: Date;
  /** When the retrieval instruction was last updated. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRetrievalInstructionResponseSchema: Schema<CreateRetrievalInstructionResponse> =
  s.object<CreateRetrievalInstructionResponse>(
    {
      retrievalInstructionId: s.string(),
      retrievalInstructionArn: s.string(),
      name: s.string(),
      status: statusAmazonBedrockRetrievalinstructionsApiSchema,
      lastTransitionStatus: lastTransitionStatusSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
