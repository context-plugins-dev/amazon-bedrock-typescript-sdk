import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether the instruction can be used. An update never lowers status. Unchanged from the previous
 * value on this response.
 */
export const StatusUpdateRetrievalInstructionResponse = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusUpdateRetrievalInstructionResponse =
  | (typeof StatusUpdateRetrievalInstructionResponse)[keyof typeof StatusUpdateRetrievalInstructionResponse]
  | (string & {});

export const statusUpdateRetrievalInstructionResponseSchema: EnumSchema<StatusUpdateRetrievalInstructionResponse> =
  s.enumOf<StatusUpdateRetrievalInstructionResponse>(StatusUpdateRetrievalInstructionResponse);
