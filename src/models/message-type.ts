import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of message (e.g., INFO, WARNING, ERROR) indicating its severity and purpose. */
export const MessageType = {
  Info: "INFO",
  Warning: "WARNING",
  Error: "ERROR",
} as const;
export type MessageType = (typeof MessageType)[keyof typeof MessageType] | (string & {});

export const messageTypeSchema: EnumSchema<MessageType> = s.enumOf<MessageType>(MessageType);
