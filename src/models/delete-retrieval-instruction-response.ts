import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRetrievalInstructionResponse = {
  /** The identifier of the deleted retrieval instruction. */
  retrievalInstructionId: string;
  /** The ARN of the retrieval instruction. */
  retrievalInstructionArn: string;
  /** The version that you deleted. Absent when you deleted the whole retrieval instruction. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRetrievalInstructionResponseSchema: Schema<DeleteRetrievalInstructionResponse> =
  s.object<DeleteRetrievalInstructionResponse>(
    {
      retrievalInstructionId: s.string(),
      retrievalInstructionArn: s.string(),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
