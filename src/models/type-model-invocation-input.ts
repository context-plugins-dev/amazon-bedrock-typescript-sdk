import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The step in the agent sequence. */
export const TypeModelInvocationInput = {
  PreProcessing: "PRE_PROCESSING",
  Orchestration: "ORCHESTRATION",
  KnowledgeBaseResponseGeneration: "KNOWLEDGE_BASE_RESPONSE_GENERATION",
  PostProcessing: "POST_PROCESSING",
  RoutingClassifier: "ROUTING_CLASSIFIER",
} as const;
export type TypeModelInvocationInput =
  | (typeof TypeModelInvocationInput)[keyof typeof TypeModelInvocationInput]
  | (string & {});

export const typeModelInvocationInputSchema: EnumSchema<TypeModelInvocationInput> =
  s.enumOf<TypeModelInvocationInput>(TypeModelInvocationInput);
