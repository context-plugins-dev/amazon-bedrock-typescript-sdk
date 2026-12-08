import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the agent-generated answer is written back to the given short-term memory
 * session, and applies only when sessionBinding is set. Valid values: DEFAULT (default) – Specifies
 * that the question and the agent-generated answer are persisted to the session as a single event.
 * This value requires generateResponse to be true. NONE – Specifies that the session is left
 * unchanged.
 */
export const PersistenceMode = {
  Default: "DEFAULT",
  None: "NONE",
} as const;
export type PersistenceMode = (typeof PersistenceMode)[keyof typeof PersistenceMode] | (string & {});

export const persistenceModeSchema: EnumSchema<PersistenceMode> = s.enumOf<PersistenceMode>(PersistenceMode);
