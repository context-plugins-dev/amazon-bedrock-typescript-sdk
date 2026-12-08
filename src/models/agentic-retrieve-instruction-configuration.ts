import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgenticRetrieveInstructionConfiguration = {
  /**
   * The identifier of the retrieval instruction. The instruction must exist in the caller's account
   * and its status must be ACTIVE.
   */
  retrievalInstructionId: string;
  /**
   * The version of the retrieval instruction to apply: a version number, or DRAFT for the
   * instruction's current reviewed content. When omitted, DRAFT is used. This default is permanent.
   */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agenticRetrieveInstructionConfigurationSchema: Schema<AgenticRetrieveInstructionConfiguration> =
  s.object<AgenticRetrieveInstructionConfiguration>(
    {
      retrievalInstructionId: s.string(),
      version: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
