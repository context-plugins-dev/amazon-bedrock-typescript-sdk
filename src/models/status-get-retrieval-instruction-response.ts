import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether you can use the instruction. You can resolve only an ACTIVE instruction at
 * retrieval time. Monotone: INACTIVE to ACTIVE once, never back. Numbered versions are always
 * ACTIVE.
 */
export const StatusGetRetrievalInstructionResponse = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusGetRetrievalInstructionResponse =
  | (typeof StatusGetRetrievalInstructionResponse)[keyof typeof StatusGetRetrievalInstructionResponse]
  | (string & {});

export const statusGetRetrievalInstructionResponseSchema: EnumSchema<StatusGetRetrievalInstructionResponse> =
  s.enumOf<StatusGetRetrievalInstructionResponse>(StatusGetRetrievalInstructionResponse);
