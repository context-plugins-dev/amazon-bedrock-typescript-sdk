import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of retrieval source. */
export const RetrievalType = {
  BedrockKnowledgeBase: "BedrockKnowledgeBase",
  BedrockAgentCoreMemory: "BedrockAgentCoreMemory",
} as const;
export type RetrievalType = (typeof RetrievalType)[keyof typeof RetrievalType] | (string & {});

export const retrievalTypeSchema: EnumSchema<RetrievalType> = s.enumOf<RetrievalType>(RetrievalType);
