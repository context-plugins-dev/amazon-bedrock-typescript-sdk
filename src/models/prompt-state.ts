import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to allow the agent to carry out the step specified in the promptType. If you
 * set this value to DISABLED, the agent skips that step. The default state for each promptType is
 * as follows. PRE_PROCESSING – DISABLED ORCHESTRATION – ENABLED KNOWLEDGE_BASE_RESPONSE_GENERATION
 * – ENABLED POST_PROCESSING – DISABLED
 */
export const PromptState = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type PromptState = (typeof PromptState)[keyof typeof PromptState] | (string & {});

export const promptStateSchema: EnumSchema<PromptState> = s.enumOf<PromptState>(PromptState);
