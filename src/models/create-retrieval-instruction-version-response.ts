import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRetrievalInstructionVersionResponse = {
  /** The identifier of the retrieval instruction. */
  retrievalInstructionId: string;
  /** The ARN of the retrieval instruction. Versions do not have their own ARN. */
  retrievalInstructionArn: string;
  /**
   * The number of the version created. Versions are numbered from 1 and allocated monotonically; a
   * number is never reused, even after the version is deleted.
   */
  version: string;
  /** When this version was created. */
  createdAt: Date;
  /** The description of this version, when one was supplied. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRetrievalInstructionVersionResponseSchema: Schema<CreateRetrievalInstructionVersionResponse> =
  s.object<CreateRetrievalInstructionVersionResponse>(
    {
      retrievalInstructionId: s.string(),
      retrievalInstructionArn: s.string(),
      version: s.string(),
      createdAt: s.dateTime(),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
