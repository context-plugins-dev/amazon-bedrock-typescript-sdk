import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgenticRetrieveAppliedInstruction = {
  /** The identifier of the retrieval instruction applied. */
  id: string;
  /**
   * The version that was applied: a version number, or DRAFT. The service reports this version
   * whenever it reports appliedInstruction, including DRAFT when the request did not specify a
   * version.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveAppliedInstructionSchema: Schema<AgenticRetrieveAppliedInstruction> =
  s.object<AgenticRetrieveAppliedInstruction>(
    {
      id: s.string(),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
