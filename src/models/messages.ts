import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Selective guarding mode for user messages. */
export const Messages = {
  Selective: "SELECTIVE",
  Comprehensive: "COMPREHENSIVE",
} as const;
export type Messages = (typeof Messages)[keyof typeof Messages] | (string & {});

export const messagesSchema: EnumSchema<Messages> = s.enumOf<Messages>(Messages);
