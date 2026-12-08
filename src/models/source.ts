import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies what output is prompting the agent to reprompt the input. */
export const Source = {
  ActionGroup: "ACTION_GROUP",
  KnowledgeBase: "KNOWLEDGE_BASE",
  Parser: "PARSER",
} as const;
export type Source = (typeof Source)[keyof typeof Source] | (string & {});

export const sourceSchema: EnumSchema<Source> = s.enumOf<Source>(Source);
