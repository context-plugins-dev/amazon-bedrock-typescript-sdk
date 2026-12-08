import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListRetrievalInstructions = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
} as const;
export type StatusListRetrievalInstructions =
  | (typeof StatusListRetrievalInstructions)[keyof typeof StatusListRetrievalInstructions]
  | (string & {});

export const statusListRetrievalInstructionsSchema: EnumSchema<StatusListRetrievalInstructions> =
  s.enumOf<StatusListRetrievalInstructions>(StatusListRetrievalInstructions);
