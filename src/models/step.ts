import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current step in the retrieval process. */
export const Step = {
  Planning: "Planning",
  Retrieval: "Retrieval",
  SpeculativeRetrieval: "SpeculativeRetrieval",
  FullDocumentExpansion: "FullDocumentExpansion",
  SessionHistoryLoad: "SessionHistoryLoad",
  CodeExecution: "CodeExecution",
} as const;
export type Step = (typeof Step)[keyof typeof Step] | (string & {});

export const stepSchema: EnumSchema<Step> = s.enumOf<Step>(Step);
