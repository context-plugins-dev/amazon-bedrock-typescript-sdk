import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The step in the agent sequence that this prompt configuration applies to. */
export const PromptType = {
  PreProcessing: "PRE_PROCESSING",
  Orchestration: "ORCHESTRATION",
  PostProcessing: "POST_PROCESSING",
  KnowledgeBaseResponseGeneration: "KNOWLEDGE_BASE_RESPONSE_GENERATION",
  MemorySummarization: "MEMORY_SUMMARIZATION",
} as const;
export type PromptType = (typeof PromptType)[keyof typeof PromptType] | (string & {});

export const promptTypeSchema: EnumSchema<PromptType> = s.enumOf<PromptType>(PromptType);
